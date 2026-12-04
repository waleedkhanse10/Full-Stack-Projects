import { Router } from "express";
import { verifyJwt } from "../middlewares/user.middleware.js";
import { registerUser, loginUser, logoutUser, getLoggedInUser } from "../controllers/user.controller.js";

const router = Router();

router.post("/register", registerUser)
router.post("/login", loginUser)
router.post("/logout", verifyJwt, logoutUser)
router.get("/me", verifyJwt, getLoggedInUser)

export default router;