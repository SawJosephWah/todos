// src/routes/userRoutes.ts
import { Router } from "express";
import { getUserProfile, logoutUser, registerUser, updateUserProfile } from "../controllers/userControllers";
import { loginUser } from "../controllers/userControllers";
import { protect } from "../middleware/authMiddleware";

const router = Router();

// ✅ Register route
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", protect, logoutUser);
router.get("/profile", protect, getUserProfile);
router.put("/update-profile", protect, updateUserProfile);

export default router;
