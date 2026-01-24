// src/utils/generateToken.ts
import { Response } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";

export const generateToken = (
  res: Response,
  payload: object,
  expiresIn: number = 60 * 60
) => {
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // true in production
    sameSite: "strict",
    maxAge: expiresIn * 1000, // convert seconds to milliseconds
  });

};
