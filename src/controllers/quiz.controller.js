import { Quiz } from "../models/quiz.model.js";
import { async_handler } from "../utils/async_handler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";
const listQuizzes = async_handler(async (req, res) => {
  try {
    const { category, difficulty, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (category?.trim()) {
      filter.category = category?.trim();
    }
    if (difficulty?.trim()) {
      filter.difficulty = difficulty?.trim();
    }
    const quizzes = await Quiz.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select("-rounds");

    if (!quizzes) {
      throw new ApiError(
        411,
        "No quiz of the required category and difficulty found",
      );
    }
    res
      .status(200)
      .json(new ApiResponse(200, quizzes, "Quizzes Obtained sucessfully"));
  } catch (error) {
    throw new ApiError(501, error.message, "Not able to fetch Quizes");
  }
});

const listQuizzesRounds = async_handler(async (req, res) => {
  try {
    const quizId = req.params.quizId;
    const quiz = await Quiz.findById(quizId).select("-rounds.questions");
    if (!quiz) {
      throw new ApiError(412, "Invalid Quiz ID");
    }
    res
      .status(200)
      .json(new ApiResponse(200, quiz, "Rounds Obtained sucessfully"));
  } catch (error) {}
});

const listQuizzesRoundsQuestion = async_handler(async (req, res) => {
  try {
    const { quizId } = req.params;
    const { roundName } = req.query;

    if (!quizId || !mongoose.Types.ObjectId.isValid(quizId)) {
      throw new ApiError(400, "Valid quizId is required");
    }

    if (!roundName || typeof roundName !== "string") {
      throw new ApiError(400, "roundName query parameter is required");
    }

    const result = await Quiz.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(quizId),
        },
      },
      {
        $unwind: "$rounds",
      },
      {
        $match: {
          "rounds.roundName": roundName,
        },
      },
      {
        $project: {
          _id: 0,
          roundName: "$rounds.roundName",
          questions: {
            $map: {
              input: "$rounds.questions",
              as: "q",
              in: {
                _id: "$$q._id",
                questionText: "$$q.questionText",
                points: "$$q.points",
                options: {
                  $map: {
                    input: "$$q.options",
                    as: "opt",
                    in: {
                      _id: "$$opt._id",
                      text: "$$opt.text",
                    },
                  },
                },
              },
            },
          },
        },
      },
    ]);

    const questions = result[0]?.questions ?? [];

    return res
      .status(200)
      .json(new ApiResponse(200, questions, "Questions obtained"));
  } catch (error) {
    throw new ApiError(400, error.message);
  }
});

export { listQuizzes, listQuizzesRounds, listQuizzesRoundsQuestion };
