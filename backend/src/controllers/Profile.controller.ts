import { type Response, type NextFunction } from "express";
import { ProfileService } from "../services/Profile.service.ts";
import { profileSchema } from "../validators/profile.validator.ts";
import { type AuthRequest } from "../middlewares/auth.middleware.ts";

const profileService = new ProfileService();

export class ProfileController {
  static async upsertProfile(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const data = profileSchema.parse(req.body);

      const profile = await profileService.createOrUpdateProfile(
        req.userId!,
        data
      );

      res.status(200).json({
        message: "Profile saved successfully",
        profile
      });
    } catch (error) {
      next(error);
    }
  }

  // ✅ UPLOAD OR REPLACE BIODATA (ONE ENTRY POINT)
  static async uploadBiodataPdf(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      if (!req.file) {
        throw new Error("PDF file is required");
      }

      await profileService.replaceBiodataPdf(
        req.userId!,
        req.file.buffer
      );

      res.status(200).json({
        message: "Biodata uploaded successfully"
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteBiodata(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      await profileService.deleteBiodataPdf(req.userId!);
      res.json({ message: "Biodata deleted successfully" });
    } catch (error) {
      next(error);
    }
  }

  static async getProfiles(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const profiles = await profileService.getProfiles(req.userId!);
      res.status(200).json({ profiles });
    } catch (error) {
      next(error);
    }
  }

  static async getFilteredProfiles(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const result = await profileService.getFilteredProfiles(
        req.userId!,
        req.query
      );

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
