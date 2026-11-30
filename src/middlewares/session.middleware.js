
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import { async_handler } from "../utils/async_handler.js";
import { COOKIE_NAME } from "../constant.js";
export const sessionAttempt = async_handler(async (req, res, next) => {
     try {
        const token = req?.cookies?.COOKIE_NAME;
        if (!token) {
          throw new ApiError(404, "No token");
        }
    
        const decodedToken = await jwt.verify(
          token,
          process.env.REFRESH_TOKEN_SECRET,
        );
        req.attemptId=decodedToken.attemptId;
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
