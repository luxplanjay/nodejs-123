import { Router } from "express";
import { celebrate } from "celebrate";
import {
  loginUserSchema,
  regsiterUserSchema,
} from "../validations/authValidation.js";
import {
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/authController.js";

const router = Router();

router.post("/auth/register", celebrate(regsiterUserSchema), registerUser);
router.post("/auth/login", celebrate(loginUserSchema), loginUser);
router.post("/auth/logout", logoutUser);

export default router;
