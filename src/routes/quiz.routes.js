import { Router } from "express";
import {
  listQuizzes,
  listQuizzesRounds,
  listQuizzesRoundsQuestion,
} from "../controllers/quiz.controller.js";

const router = Router();
router.route("/listQuizzes").get(listQuizzes);
router.route("/listQuizzesRounds/:quizId").get(listQuizzesRounds);
router
  .route("/listQuizzesRoundsQuestion/:quizId/round")
  .get(listQuizzesRoundsQuestion);

export default router;
