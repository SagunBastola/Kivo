import { async_handler } from "../utils/async_handler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";
const generateRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(500, "User not feeded");
    }
    const refreshToken = await user.generateRefreshToken();
    user.refreshToken = refreshToken;

    const saveUser = await user.save({ validateBeforeSave: false });
    return refreshToken;
  } catch (error) {
    throw new ApiError(501, "Refresh Token Not generated");
  }
};

const registerUser = async_handler(async (req, res) => {
  const { userName, email, password, role } = req.body;

  if (!userName?.trim() || !email?.trim() || !password?.trim()) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({ $or: [{ userName }, { email }] });
  console.log("this is here");
  if (existedUser) {
    throw new ApiError(400, "username or email already exists");
  }
  const user = await User.create({
    userName,
    email,
    password,
    role
  });
  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  if (!createdUser) {
    throw new ApiError(501, "User not created");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, "User registed Sucessfully"));
});

const loginUser = async_handler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email?.trim() || !password?.trim()) {
    throw new ApiError(404, "All fields as required");
  }
  const user = await User.findOne({ email:email.trim().toLowerCase() });
  console.log(user);
  if ((!user) || !(await user.isPasswordCorrect(password))) {
    throw new ApiError(402, "Incorrect Credientials");
  }

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  const refreshToken = await generateRefreshToken(user._id);
  console.log(loggedInUser?.role);
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production"
  };
  return res
    .status(200)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(200, "User logged Sucessfully", {
        user: loggedInUser,
        refreshToken,
      }),
    );
});
const logoutUser = async_handler(async (req, res) => {
  User.findByIdAndUpdate(
    req.user._id,
    {
      $unset: { refreshToken: 1 },
    },
    {
      new: true,
    },
  );
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };
  res
    .status(200)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, "Logout sucessfully"));
});

const changePassword = async_handler(async (req, res) => {
  const { updatePassword } = req.body;
  const user = await User.findById(req?.user?._id);
  if (!updatePassword?.trim()) {
    throw new ApiError(405, "No password to entered");
  }
  user.password = updatePassword;
  await user.save();
  const updateUser = await User.findById(req?.user?.id).select(
    "-password -refreshToken",
  );
  res
    .status(200)
    .json(new ApiResponse(200, updateUser, "Password changes sucessfully"));
});

const currentProfile = async_handler(async (req, res) => {
  const user = await User.findById(req?.user?._id).select(
    "-password -refreshToken",
  );
  res.status(200).json(new ApiResponse(200, user));
});

const updateUser = async_handler(async (req, res) => {
  const user = await User.findById(req?.user?._id);
  const { userName } = req.body;
  if (!userName?.trim) {
    throw new ApiError(405, "No userName given");
  }
  const existedUser = await User.findOne({ userName });
  if (existedUser) {
    throw new ApiError(406, "UserName already exists");
  }
  user.userName = userName;
  await user.save({ validateBeforeSave: false });
  const updatedUser = await User.findById(req?.user?._id).select(
    "-password -refreshToken",
  );

  res
    .status(200)
    .json(new ApiResponse(200, updatedUser, "UserName updated sucessfully"));
});

export {
  registerUser,
  loginUser,
  logoutUser,
  changePassword,
  currentProfile,
  updateUser,
};
