import { Quiz } from "../models/quiz.model.js";
import { async_handler } from "../utils/async_handler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const createQuiz = async_handler(async (req, res) => {
  const { quizName, category, difficulty, rounds, durationSec } = req.body;
  if (!quizName?.trim() || !category?.trim() || !difficulty?.trim()) {
    throw ApiError(405, "Can't be kept Empty");
  }
  const existingQuiz = await Quiz.findOne({ quizName: quizName.trim() });
  if (existingQuiz) {
    throw new ApiError(400, {
      message: "A quiz with this name already exists",
    });
  }
  const quiz = await Quiz.create({
    quizName: quizName?.trim(),
    category,
    difficulty,
    rounds: Array.isArray(rounds) ? rounds : [],
    durationSec
  });
  const createQuiz = await Quiz.findById(quiz._id);
  if (!createQuiz) {
    throw new ApiError(404, "No quiz created");
  }

  res
    .status(200)
    .json(new ApiResponse(200, createQuiz, "Quiz has been created"));
});

const addRound = async_handler(async (req, res) => {
  const quizId = req.params.quizId;
  const { roundName, questions,durationSec } = req.body;
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new ApiError(404, "No quiz");
  }
  const roundName1 = roundName?.trim();
  const duplicateRound = quiz.rounds.some(
    (r) => r.roundName.toLowerCase() === roundName1,
  );
  if (duplicateRound) {
    throw new ApiError(400, "Duplicate Round not allowed");
  }
  quiz.rounds.push({
    roundName: roundName1,
    questions: Array.isArray(questions) ? questions : [],
    durationSec: durationSec
  });

  await quiz.save();

  const addedRound = quiz.rounds[quiz.rounds.length - 1];

  return res.status(201).json({
    message: "Round added successfully",
    data: addedRound,
    quizId: quiz._id,
  });
});

const newQuestion=(body)=>
{
    const question={};
    question.questionText=body.questionText;
    question.options=Array.isArray(body.options) ? body.options : [];
    question.points=body?.points || 1;
    return question;
}
const addQuestion = async_handler(async (req, res) => {
  const { quizId, roundId } = req.params;

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new ApiError(404, "Quiz not found");
  }

  const round = quiz.rounds.id(roundId);
  if (!round) {
    throw new ApiError(404, "Round not found in this quiz");
  }

  const questionDoc = newQuestion(req.body);
  round.questions.push(questionDoc);

  await quiz.save();

  const addedQuestion = round.questions[round.questions.length - 1];

  return res
    .status(201)
    .json(new ApiResponse(201, addedQuestion, "Question added successfully"));
});
export { createQuiz, addRound, addQuestion };
