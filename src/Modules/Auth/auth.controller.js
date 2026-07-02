import * as authValidation from "./auth.validation.js";
import { validation } from "../../middlewares/validation.middleware.js";
import { asyncHandler } from "../../Utils/asyncHandler.js";
import * as authServices from "./auth.services.js";
import { Router } from "express";

const router = Router();

//  Register
router.post(
  "/register",
  validation(authValidation.registerSchema),
  asyncHandler(authServices.registerUser)
);

//  Login
router.post(
  "/login",
  validation(authValidation.loginSchema),
  asyncHandler(authServices.loginUser)
);

export default router;
