import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "./auth.middleware.ts";
import { ProfileRepository } from "../repositories/Profile.repository.ts";

const profileRepo = new ProfileRepository();

export async function requireCompletedProfile(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const isCompleted = await profileRepo.isProfileCompleted(req.userId!);

  if (!isCompleted) {
    return res.status(403).json({
      message: "Complete your profile to access this feature"
    });
  }

  next();
}
