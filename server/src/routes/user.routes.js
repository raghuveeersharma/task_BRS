import express from "express";
import {
  login,
  protectedRout,
  signup,
} from "../controllers/auth.controllers.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/protected", authMiddleware, protectedRout);

export default router;
