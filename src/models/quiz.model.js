import mongoose, { Schema } from "mongoose";

const optionSchema = new Schema({
  text: {
    type: String,
    required: true,
  },
  isCorrect: {
    type: Boolean,
    default: false,
  },
});

const questionSchema = new Schema({
  questionText: {
    type: String,
    required: true,
  },
  options: [optionSchema],
  points: {
    type: Number,
    default: 1,
  },
});
const roundsSchema = new Schema(
  {
    roundName: {
      type: String,
      required: true,
      unique: true,
    },
    questions: [questionSchema],
    durationSec :
    {
      type: Number
    }
  },
  {
    timestamps: true,
  },
);
const quizSchema = new Schema(
  {
    quizName: {
      type: String,
      unique: true,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Science",
        "Literature",
        "Sports",
        "History",
        "Geography",
        "Others",
      ],
      default: "Others",
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    rounds: [roundsSchema],
    durationSec:
    {
      type:Number
    }
  },
  {
    timestamps: true,
  },
);

export const Quiz = mongoose.model("Quiz", quizSchema);
