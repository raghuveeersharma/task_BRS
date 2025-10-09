import express from "express";
import { getUsers, login, signup } from "../controllers/auth.controllers.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/protected", authMiddleware, getUsers);

export default router;
