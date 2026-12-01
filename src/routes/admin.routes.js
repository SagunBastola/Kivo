import { Router } from "express";
import { adminVerifyJWT } from "../middlewares/adminauth.middleware.js";
import { createQuiz,addRound,addQuestion } from "../controllers/admin.controller.js";
const router=Router();

router.post("/",adminVerifyJWT ,createQuiz);
router.post("/:quizId/rounds", adminVerifyJWT,addRound);
router.post("/:quizId/rounds/:roundId/questions",adminVerifyJWT ,addQuestion);

export default router;