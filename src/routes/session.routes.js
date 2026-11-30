import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  startQuiz,
  getCurrentRoundQuestions,
  submitAnswer,
  endSession,
} from "../controllers/session.controller.js";
import { sessionAttempt } from "../middlewares/session.middleware.js";
const router = Router();
router.get("/start/:quizId", verifyJWT, startQuiz);
router.get(
  "/current-round",
  verifyJWT,
  sessionAttempt,
  getCurrentRoundQuestions,
);
router.post("/submit-answer", verifyJWT, sessionAttempt, submitAnswer);
router.get("/end-session", verifyJWT, sessionAttempt, endSession);
export default router;
