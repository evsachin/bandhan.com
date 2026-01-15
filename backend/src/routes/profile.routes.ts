import { Router } from "express";
import { ProfileController } from "../controllers/Profile.controller.ts";
import { requireAuth } from "../middlewares/auth.middleware.ts";
import { uploadPdf } from "../middlewares/uploadPdf.middleware.ts";
import { requireCompletedProfile } from "../middlewares/profileComplete.middleware.ts";

const router = Router();

router.post("/", requireAuth, ProfileController.upsertProfile);
router.get(
  "/",
  requireAuth,
  requireCompletedProfile,
  ProfileController.getProfiles
);
router.post(
  "/biodata",
  requireAuth,
  uploadPdf.single("biodata"),
  ProfileController.uploadBiodataPdf
);

router.put(
  "/biodata",
  requireAuth,
  uploadPdf.single("biodata"),
  ProfileController.uploadBiodataPdf
);

router.delete(
  "/biodata",
  requireAuth,
  ProfileController.deleteBiodata
);

router.get(
  "/search",
  requireAuth,
  requireCompletedProfile,
  ProfileController.getFilteredProfiles
);



export default router;
