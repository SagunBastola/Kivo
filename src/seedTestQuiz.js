import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import mongoose from "mongoose";
import { Quiz } from "./models/quiz.model.js";
import { DB_NAME } from "./constant.js";
const TEST_QUIZ_NAME = "[TEST] General Knowledge Seed Quiz";

const testQuestionsRound1 = [
  {
    questionText: "Which planet in our solar system has the most moons?",
    options: [
      { text: "Mars", isCorrect: false },
      { text: "Saturn", isCorrect: true },
      { text: "Venus", isCorrect: false },
      { text: "Mercury", isCorrect: false },
    ],
    points: 2,
  },
  {
    questionText: "What is the chemical symbol for gold?",
    options: [
      { text: "Au", isCorrect: true },
      { text: "Ag", isCorrect: false },
      { text: "Fe", isCorrect: false },
      { text: "Pb", isCorrect: false },
    ],
    points: 1,
  },
];

const testQuestionsRound2 = [
  {
    questionText: "Which ocean is the largest on Earth?",
    options: [
      { text: "Atlantic Ocean", isCorrect: false },
      { text: "Indian Ocean", isCorrect: false },
      { text: "Pacific Ocean", isCorrect: true },
      { text: "Arctic Ocean", isCorrect: false },
    ],
    points: 2,
  },
];

function buildSeedData() {
  // Unique suffix per run avoids collisions with any collection-wide rounds.roundName index
  const runTag = Date.now();

  return {
    quizName: TEST_QUIZ_NAME,
    category: "Science",
    difficulty: "Medium",
    rounds: [
      {
        roundName: `Round 1 - Core Science (${runTag})`,
        questions: testQuestionsRound1,
      },
      {
        roundName: `Round 2 - Earth & Oceans (${runTag})`,
        questions: testQuestionsRound2,
      },
    ],
  };
}

async function resetAndSeed() {
  if (!process.env.MONGODB_URI) {
    throw new Error("Missing MONGO_URI environment variable");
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

    // 2. Insert fresh test data with schema validation enabled
    const createdQuiz = await Quiz.create(buildSeedData());

    console.log("Seeded quiz successfully:");
    console.log({
      quizId: createdQuiz._id.toString(),
      quizName: createdQuiz.quizName,
      rounds: createdQuiz.rounds.map((r) => ({
        roundName: r.roundName,
        questionCount: r.questions.length,
      })),
    });
  } catch (err) {
    console.error("Failed to seed test quiz:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

resetAndSeed();
