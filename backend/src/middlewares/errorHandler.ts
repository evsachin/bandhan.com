import { type Request, type Response, type NextFunction } from "express";
import { ZodError } from "zod";

export function errorHandler(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Validation error",
      errors: error.issues
    });
  }

  res.status(400).json({
    message: error.message || "Something went wrong"
  });
}
