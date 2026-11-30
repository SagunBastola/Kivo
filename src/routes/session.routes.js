import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware";
import { startQuiz } from "../controllers/session.controller";

const router=Router();
router.route('/start/:quizId',verifyJWT,startQuiz);

export default router