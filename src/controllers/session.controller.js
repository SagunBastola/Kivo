import { ApiError } from "../utils/ApiError";
import { async_handler } from "../utils/async_handler";
import { User } from "../models/user.model";
import { Quiz } from "../models/quiz.model";
import jwt from "jsonwebtoken";
import { QuizAttempt } from "../models/quizAttempt.model";


const cookieName = "quizSession";
const getRoundDeadline = async (quiz, roundIndex, fromTime, quizExpiresAt) => {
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
      expiresIn: process.env.SESSION_LENGTH,
    },
  );
};

const pushFinalScore = async (attempt, finalStatus) => {
  if (attempt.status != "in_progress") {
    return attempt;
  }
  attempt.status = finalStatus;
  attempt.finalized = new Date();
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

  const quiz = await Quiz.findById(quizId);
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
  const roundExpiresAt =await getRoundDeadline(quiz, 0, now, quizExpiresAt);

  const attempt = await QuizAttempt.create({
    userId: loggedInUser._id,
    quizId: quiz._id,
    score: 0,
    currentRoundIndex: 0,
    startedAt: new Date(now),
    roundExpiresAt,
    quizExpiresAt,
    status: "in_progress",
  });

  const sessionToken = signSessionToken({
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
  const safeQuiz = quiz.toObject();
  safeQuiz.rounds = (safeQuiz.rounds || []).map(
    ({ questions, ...rest }) => rest,
  );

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
export { startQuiz };
