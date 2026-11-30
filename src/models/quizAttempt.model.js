import mongoose, { Schema } from "mongoose";


const quizAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["in_progress", "completed", "expired", "abandoned"],
      default: "in_progress",
      index: true,
    },
    startedAt: {
      type: Number, 
      required: true,
    },
    quizExpiresAt: {
      type: Number, 
      required: true,
      index: true,
    },
    currentRoundIndex: {
      type: Number,
      default: 0,
    },
    roundStartedAt: {
      type: Number, 
      required: true,
    },
    roundExpiresAt: {
      type: Number, 
      required: true,
      index: true,
    },
    score: {
      type: Number,
      default: 0,
    },
    scorePushedAt: {
      type: Date,
      default: null,
    },
    finalizedAt: {
      type: Date,
      default: null,
    },
    finalizeReason: {
      type: String,
      enum: [null, "user_submitted", "all_rounds_finished", "quiz_time_expired"],
      default: null,
    },
  },
  { timestamps: true }
);

export const QuizAttempt = mongoose.model("QuizAttempt", quizAttemptSchema);