
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import { async_handler } from "../utils/async_handler.js";

export const adminVerifyJWT = async_handler(async (req, res, next) => {
  try {
    const token = req?.cookies?.refreshToken;
    if (!token) {
      throw new ApiError(404, "No token");
    }

    const decodedToken = await jwt.verify(
      token,
      process.env.REFRESH_TOKEN_SECRET,
    );
    console.log("auth this this");
    const user = await User.findById(decodedToken?._id);

    if (!user) {
      throw new ApiError(402, "Credientials is incorrect");
    }
    req.user = user;
    console.log("verified");
    if(user?.role ==="User" || !user?.role)
    {
        throw new ApiError(412,"No admin access");
    }
    next();
  } catch (error) {
    console.error("AdminverifyJWT error:", error);
    if (error instanceof ApiError) {
      return next(error);
    }
    return next(
      new ApiError(401, error?.message || "Invalid or expired token"),
    );
  }
});
