  import { Router } from "express";
  import {
    registerUser,
    loginUser,
    logoutUser,
    changePassword,
    currentProfile,
    updateUser,
  } from "../controllers/user.controller.js";
  import { verifyJWT } from "../middlewares/auth.middleware.js";
  const router = Router();

  router.route("/register").post(registerUser);
  router.route("/login").post(loginUser);

  router.route("/logout").get(verifyJWT, logoutUser);
  router.route("/changePassword").post(verifyJWT, changePassword);
  router.route("/currentUser").get(verifyJWT, currentProfile);
  router.route("/updateUser").patch(verifyJWT, updateUser);

  export default router;
