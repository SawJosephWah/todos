// src/utils/catchAsync.ts
import { Request, Response, NextFunction } from "express";

// Wraps an async controller and forwards errors to next()
export const catchAsync = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {

  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next); // any error will be passed to global error handler
  };
};
