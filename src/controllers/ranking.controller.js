import { User } from "../models/user.model.js";
import { async_handler } from "../utils/async_handler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
const getLeaderboard = async_handler(async (req, res) => {
  const leaderboard = await User.aggregate([
    {
      $sort: {
        highestScore: -1,
      },
    },
    {
      $project: {
        userName: 1,
        highestScore: 1,
        _id: 0,
      },
    },
  ]);
  res.status(200).json(
      new ApiResponse(200,leaderboard,"leaderboard Updated sucessfully")
    );
});

export {getLeaderboard};