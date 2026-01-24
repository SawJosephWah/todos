// src/middleware/authMiddleware.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { catchAsync } from "../utils/catchAsync";

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";

// Extend Express Request to include typed user
export interface AuthRequest extends Request {
  user?: {
    _id: string;
    name: string;
    email: string;
  };
}

export const protect = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1️⃣ Get token from cookies
  const token = req.cookies?.token;
  if (!token) {
    const err = new Error("Not authorized, token missing") as any;
    err.statusCode = 401;
    throw err;
  }

  let decoded: { id: string; email: string };
  try {
    // 2️⃣ Verify token
    decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string };
  } catch (err) {
    const error = new Error("Not authorized, invalid token") as any;
    error.statusCode = 401;
    throw error;
  }

  // 3️⃣ Find user (select only _id, name, email)
  const user = await User.findById(decoded.id).select("_id name email");
  if (!user) {
    const err = new Error("Not authorized, user not found") as any;
    err.statusCode = 401;
    throw err;
  }

  // 4️⃣ Attach user to request
  req.user = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  };

  next();
});
