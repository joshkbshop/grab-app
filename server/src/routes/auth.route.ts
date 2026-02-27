import {
  Login,
  Logout,
  Register,
  ForgotPassword,
  ResetPassword,
} from "@/controller/auth.controller";
import express from "express";

const router = express.Router();

router.post("/login", Login);
router.post("/register", Register);
router.post("/logout/:id", Logout);
router.post("/forgot_password", ForgotPassword);
router.put("/reset-password", ResetPassword);

export default router;
