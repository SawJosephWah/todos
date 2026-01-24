import { Request, Response } from "express";
import User from "../models/User";
import jwt from "jsonwebtoken";
import { generateToken } from "../utils/generateToken";
import { catchAsync } from "../utils/catchAsync";
import { AuthRequest } from "../middleware/authMiddleware";

export const registerUser = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  // 1️⃣ Validate input
  if (!name || !email || !password) {
    throw Object.assign(new Error("All fields are required"), { statusCode: 400 });
  }

  // 2️⃣ Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw Object.assign(new Error("Email already registered"), { statusCode: 400 });
  }

  // 3️⃣ Create new user
  const user = new User({ name, email, password });
  await user.save();

  generateToken(res, { id: user._id, email: user.email });

  // 4️⃣ Send response
  res.status(201).json({
    message: "User registered successfully",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

export const loginUser = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password)
    throw Object.assign(new Error("Email and password required"), { statusCode: 400 });

  const user = await User.findOne({ email });
  if (!user) throw Object.assign(new Error("Invalid credentials"), { statusCode: 401 });

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw Object.assign(new Error("Invalid credentials"), { statusCode: 401 });

  generateToken(res, { id: user._id, email: user.email });

  return res.status(200).json({
    message: "Login successful",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

export const logoutUser = catchAsync(async (req: Request, res: Response) => {
  // Clear the cookie by setting it empty and expiring immediately
  res.cookie("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(0), // immediately expires
  });

  res.status(200).json({
    message: "Logout successful",
  });
});

// export const getUserProfile = catchAsync(async (req: Request, res: Response) => {
//   res.status(200).json({ message: "Get user profile - placeholder" });
// });

export const getUserProfile = catchAsync(async (req: AuthRequest, res: Response) => {
  if (!req.user?._id) {
    const err = new Error("User ID missing in request") as any;
    err.statusCode = 400;
    throw err;
  }

  const user = await User.findById(req.user._id).select("_id name email");
  if (!user) {
    const err = new Error("User not found") as any;
    err.statusCode = 404;
    throw err;
  }

  res.status(200).json({
    message: "User profile fetched successfully",
    user,
  });
});

// ------------------ UPDATE USER PROFILE ------------------
export const updateUserProfile = catchAsync(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user?._id);

  if (!user) {
    throw Object.assign(new Error("User not found"), { statusCode: 404 });
  }

  const { name, email, password } = req.body;

  // 1️⃣ Validate required fields
  if (!name || !email) {
    throw Object.assign(new Error("Name and email are required"), { statusCode: 400 });
  }

  // 2️⃣ Check if new email is already taken by another user
  // We look for the email but exclude the current user's ID
  if (email !== user.email) {
    const emailExists = await User.findOne({ email, _id: { $ne: user._id } });
    if (emailExists) {
      throw Object.assign(new Error("Email is already in use by another account"), { statusCode: 400 });
    }
  }

  // 3️⃣ Apply updates
  user.name = name;
  user.email = email;

  if (password) {
    user.password = password;
  }

  const updatedUser = await user.save();

  // 4️⃣ Send response
  res.status(200).json({
    message: "Profile updated successfully",
    user: {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
    },
  });
});
