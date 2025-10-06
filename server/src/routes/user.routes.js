import express from "express";
import {
  login,
  protectedRout,
  signup,
} from "../controllers/auth.controllers.js";
import verifyJwt from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/protected", verifyJwt, protectedRout);

export default router;
