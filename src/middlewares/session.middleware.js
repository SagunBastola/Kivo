import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import { async_handler } from "../utils/async_handler.js";
import { COOKIE_NAME } from "../constant.js";
export const sessionAttempt = async_handler(async (req, res, next) => {
  try {
    const token = req?.cookies?.quizSession;
    if (!token) {
      throw new ApiError(404, "No token");
    }

    const decodedToken = await jwt.verify(
      token,
      process.env.SESSION_TOKEN_SECRET,
    );
    console.log("session");
    req.attemptId = decodedToken.payload;
    next();
  } catch (error) {
    console.error("sessionAttempt error:", error);
    if (error instanceof ApiError) {
      return next(error);
    }
    return next(
      new ApiError(401, error?.message || "Invalid or expired token"),
    );
  }
});
