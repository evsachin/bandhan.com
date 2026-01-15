import { Router } from "express";
import { BookmarkController } from "../controllers/Bookmark.controller.ts";
import { requireAuth } from "../middlewares/auth.middleware.ts";
import { requireCompletedProfile } from "../middlewares/profileComplete.middleware.ts";

const router = Router();

router.post(
  "/",
  requireAuth,
  requireCompletedProfile,
  BookmarkController.add
);

router.delete(
  "/:profileId",
  requireAuth,
  BookmarkController.remove
);

router.get(
  "/",
  requireAuth,
  BookmarkController.list
);

export default router;
