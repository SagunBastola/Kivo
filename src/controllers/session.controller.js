import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { async_handler } from "../utils/async_handler.js";
import { User } from "../models/user.model.js";
import { Quiz } from "../models/quiz.model.js";
import jwt from "jsonwebtoken";
import { QuizAttempt } from "../models/quizAttempt.model.js";
import { COOKIE_NAME } from "../constant.js";

const getRoundDeadline = (quiz, roundIndex, fromTime, quizExpiresAt) => {
  const round = quiz.rounds?.[roundIndex];
  if (!round) {
    return null;
  }
  const roundMs = (round.durationSec ?? 60) * 1000;
  return Math.min(fromTime + roundMs, quizExpiresAt);
};

const signSessionToken = async (payload) => {
  return jwt.sign(
    {
      payload,
    },
    process.env.SESSION_TOKEN_SECRET,
    {
      expiresIn: Math.floor(payload.quizExpiresAt - Date.now() / 1000),
    },
  );
};

const pushFinalScore = async (attempt, finalStatus) => {
  if (attempt.status != "in_progress") {
    return attempt;
  }

  attempt.status = finalStatus;
  attempt.finalized = new Date();
  const user = await User.findById(attempt.userId);
  if (user) {
    user.highestScore = Math.max(user.highestScore ?? 0, attempt.score);
    await user.save({ validateBeforeSave: false });
  }

  await attempt.save();

  return attempt;
};
const syncTimersAndPushScore = async (attempt, quiz) => {
  if (!attempt || attempt.status !== "in_progress") {
    return attempt;
  }
  const now = Date.now();

  if (now >= attempt.quizExpiresAt) {
    return pushFinalScore(attempt, "expired");
  }

  let roundChanged = false;

  while (
    attempt.roundExpiresAt &&
    now >= attempt.roundExpiresAt &&
    attempt.status === "in_progress"
  ) {
    const nextIndex = attempt.currentRoundIndex + 1;
    if (nextIndex >= (quiz.rounds?.length ?? 0)) {
      return pushFinalScore(attempt, "completed");
    }
    attempt.currentRoundIndex = nextIndex;
    attempt.roundExpiresAt = getRoundDeadline(
      quiz,
      nextIndex,
      attempt.roundExpiresAt,
      attempt.quizExpiresAt,
    );
    roundChanged = true;
  }

  if (roundChanged) {
    await attempt.save();
  }

  return attempt;
};

const startQuiz = async_handler(async (req, res) => {
  if (req?.cookies?.[COOKIE_NAME]) {
    throw new ApiError(410, "Another active session already exists");
  }

  const quizId = req.params?.quizId?.trim();
  if (!quizId) {
    throw new ApiError(412, "No quiz ID provided");
  }

  const quiz = await Quiz.findById(quizId).select("-rounds.questions");
  if (!quiz) {
    throw new ApiError(412, "Not a valid quiz ID");
  }

  const loggedInUser = await User.findById(req.user._id).select("-password");
  if (!loggedInUser) {
    throw new ApiError(404, "User not found");
  }

  const now = Date.now();
  const quizDurationMs = (quiz.durationSec ?? 600) * 1000;
  const quizExpiresAt = now + quizDurationMs;

  if (!quiz.rounds?.length) {
    throw new ApiError(400, "This quiz has no rounds");
  }
  const roundExpiresAt = getRoundDeadline(quiz, 0, now, quizExpiresAt);

  const attempt = await QuizAttempt.create({
    userId: loggedInUser._id,
    quizId: quiz._id,
    score: 0,
    currentRoundIndex: 0,
    startedAt: new Date(now),
    roundStartedAt: now,
    roundExpiresAt,
    quizExpiresAt,
    status: "in_progress",
  });

  const sessionToken = await signSessionToken({
    attemptId: attempt._id.toString(),
    quizId: quiz._id.toString(),
    quizExpiresAt,
    roundExpiresAt,
  });

  const Options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: new Date(quizExpiresAt),
  };

  //see this
  const safeQuiz = {
    _id: quiz._id,
    title: quiz.title,
    description: quiz.description,
    durationSec: quiz.durationSec,
    rounds: quiz.rounds.map(({ questions, ...rest }) => rest),
  };

  return res
    .status(200)
    .cookie(COOKIE_NAME, sessionToken, Options)
    .json({
      statusCode: 200,
      message: "Quiz session generated successfully",
      data: {
        user: loggedInUser,
        quiz: safeQuiz,
        attemptId: attempt._id,
        currentRoundIndex: attempt.currentRoundIndex,
        roundExpiresAt: attempt.roundExpiresAt,
        quizExpiresAt: attempt.quizExpiresAt,
        serverNow: now,
      },
    });
});

const submitAnswer = async_handler(async (req, res) => {
  const { attemptId } = req.attemptId;
  const { questionId, selectedOptionId } = req.body;

  if (!questionId || !selectedOptionId) {
    throw new ApiError(400, "questionId and selectedOptionId are required");
  }

  const attempt = await QuizAttempt.findOne({
    _id: attemptId,
    userId: req.user._id,
  });
  if (!attempt) {
    throw new ApiError(404, "Quiz attempt not found");
  }

  const quiz = await Quiz.findById(attempt.quizId);
  if (!quiz) {
    throw new ApiError(404, "Quiz not found");
  }
  attempt.answered.some((id) => id.equals(questionId));
  await syncTimersAndPushScore(attempt, quiz);

  if (attempt.status !== "in_progress") {
    throw new ApiError(
      400,
      `Cannot submit answer; attempt is ${attempt.status}`,
    );
  }

  await attempt.save();
  const currentRound = quiz.rounds[attempt.currentRoundIndex];
  const question = currentRound?.questions.id(questionId);
  if (!question) {
    throw new ApiError(
      400,
      "Question does not belong to the active round or does not exist",
    );
  }

  const chosenOption = question.options.id(selectedOptionId);
  if (!chosenOption) {
    throw new ApiError(400, "Invalid option selected");
  }
  attempt.answered.push(questionId);
  const isCorrect = Boolean(chosenOption.isCorrect);
  const pointsEarned = isCorrect ? (question.points ?? 1) : 0;

  if (pointsEarned > 0) {
    attempt.score += pointsEarned;
    await attempt.save();
  }

  return res.status(200).json({
    statusCode: 200,
    message: isCorrect ? "Correct answer" : "Incorrect answer",
    data: {
      questionId: question._id,
      selectedOptionId: chosenOption._id,
      isCorrect,
      pointsEarned,
      currentScore: attempt.score,
      currentRoundIndex: attempt.currentRoundIndex,
      roundExpiresAt: attempt.roundExpiresAt,
      quizExpiresAt: attempt.quizExpiresAt,
    },
  });
});

const endSession = async_handler(async (req, res) => {
  const { attemptId } = req.attemptId;

  const attempt = await QuizAttempt.findOne({
    _id: attemptId,
    userId: req.user._id,
  });

  if (!attempt) {
    throw new ApiError(404, "Quiz attempt not found");
  }

  if (attempt.status !== "in_progress") {
    throw new ApiError(400, `Attempt is already ${attempt.status}`);
  }

  // Update attempt
  attempt.status = "completed";
  attempt.finalizeReason = "user_submitted";
  attempt.finalizedAt = new Date();

  // Update user's highest score
  const user = await User.findById(attempt.userId);

  if (user) {
    user.highestScore = Math.max(user.highestScore ?? 0, attempt.score);

    await user.save({ validateBeforeSave: false });
  }

  await attempt.save();

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .clearCookie(COOKIE_NAME, options)
    .json(new ApiResponse(200, "Session completed successfully"));
});

const sanitizeQuestionsForClient = (questions = []) =>
  questions.map((q) => ({
    _id: q._id,
    questionText: q.questionText,
    points: q.points,
    options: (q.options || []).map((opt) => ({
      _id: opt._id,
      text: opt.text,
    })),
  }));

const getCurrentRoundQuestions = async_handler(async (req, res) => {
  const { attemptId } = req.attemptId;

  const attempt = await QuizAttempt.findOne({
    _id: attemptId,
    userId: req.user._id,
  });
  if (!attempt) {
    throw new ApiError(404, "Quiz attempt not found");
  }

  const quiz = await Quiz.findById(attempt.quizId);
  if (!quiz) {
    throw new ApiError(404, "Quiz not found");
  }

  await syncTimersAndPushScore(attempt, quiz);

  if (attempt.status !== "in_progress") {
    const options = {
      httpOnly: true,
      secure: true,
    };

    return res
      .status(200)
      .clearCookie(COOKIE_NAME, options)
      .json(new ApiResponse(200,  `Attempt is ${attempt.status}`));
  }

  const currentRound = quiz.rounds[attempt.currentRoundIndex];
  if (!currentRound) {
    throw new ApiError(404, "Current round not found");
  }

  return res.status(200).json({
    statusCode: 200,
    message: "Current round questions fetched",
    data: {
      attemptId: attempt._id,
      currentRoundIndex: attempt.currentRoundIndex,
      roundName: currentRound.roundName,
      roundExpiresAt: attempt.roundExpiresAt,
      quizExpiresAt: attempt.quizExpiresAt,
      serverNow: Date.now(),
      questions: sanitizeQuestionsForClient(currentRound.questions),
    },
  });
});

export { startQuiz, submitAnswer, getCurrentRoundQuestions, endSession };
