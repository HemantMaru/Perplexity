import { Router } from "express";
import {
  register,
  verifyEmail,
  login,
  getme,
  resendVerificationEmail,
} from "../controller/auth.controller.js";
import {
  loginValidator,
  registerValidator,
} from "../validators/auth.validator.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
const authRouter = Router();
authRouter.post("/register", registerValidator, register);
authRouter.post("/login", loginValidator, login);
authRouter.get("/verify-email", verifyEmail);
authRouter.get("/get-me", authMiddleware, getme);
authRouter.post("/resend-verification-email", resendVerificationEmail);

export default authRouter;
