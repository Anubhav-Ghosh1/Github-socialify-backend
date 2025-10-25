import express from "express";
import {
  signup,
  login,
  getUserInformation,
  logoutUser,
} from "../controller/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/userInfo", verifyJWT, getUserInformation);
router.post("/logout", verifyJWT, logoutUser);

export default router;
