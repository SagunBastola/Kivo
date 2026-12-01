import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import mongoose from "mongoose";
import { Quiz } from "../models/quiz.model.js";
import { DB_NAME } from "../constant.js";
import { tenQuizzes } from "./testData.js"; // your 10-quiz array

const TEST_PREFIX = "[TEST] ";

function buildSeedQuizzes() {
  const runTag = Date.now();

  return tenQuizzes.map((quiz) => ({
    ...quiz,
    quizName: `${TEST_PREFIX}${quiz.quizName}`,
    rounds: quiz.rounds.map((round) => ({
      ...round,
      roundName: `${round.roundName} (${runTag})`,
    })),
  }));
}

async function resetAndSeed() {
  if (!process.env.MONGODB_URI) {
    throw new Error("Missing MONGODB_URI environment variable");
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME });

    // 1. Remove previous test quiz data cleanly
    const deleted = await Quiz.deleteMany({
      quizName: { $regex: /^\[TEST\]/ },
    });
    console.log(
      `Cleared ${deleted.deletedCount} previous test quiz document(s).`,
    );

    // 2. Insert all 10 test quizzes with schema validation enabled
    const seedDocs = buildSeedQuizzes();
    const insertedQuizzes = await Quiz.insertMany(seedDocs, {
      ordered: false,
    });

    console.log(`Seeded ${insertedQuizzes.length} quiz(zes) successfully:`);
    console.log(
      insertedQuizzes.map((q) => ({
        quizId: q._id.toString(),
        quizName: q.quizName,
        rounds: q.rounds.map((r) => ({
          roundName: r.roundName,
          questionCount: r.questions.length,
        })),
      })),
    );
  } catch (err) {
    console.error("Failed to seed test quizzes:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

resetAndSeed();