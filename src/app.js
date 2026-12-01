import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(cors({ origin: process.env.CROSS_ORIGIN || "http://localhost:5173", credentials: true }));
import userRouter from "./routes/user.routes.js";
app.use("/api/v1/users", userRouter);

import quizRouter from "./routes/quiz.routes.js";
app.use("/api/v1/quizzes", quizRouter);

import sessionRouter from "./routes/session.routes.js";
app.use("/api/v1/session", sessionRouter);

import rankingRouter from "./routes/ranking.routes.js";
app.use("/api/v1/ranking", rankingRouter);

import adminRouter from "./routes/admin.routes.js";
app.use("/api/v1/admin", adminRouter);

export { app };
