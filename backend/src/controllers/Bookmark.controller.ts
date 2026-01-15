import { type Response, type NextFunction } from "express";
import { BookmarkService } from "../services/Bookmark.service.ts";
import { type AuthRequest } from "../middlewares/auth.middleware.ts";

const bookmarkService = new BookmarkService();

export class BookmarkController {
  static async add(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { profileId } = req.body;

      await bookmarkService.addBookmark(
        req.userId!,
        profileId
      );

      res.status(201).json({
        message: "Profile bookmarked"
      });
    } catch (error) {
      next(error);
    }
  }

  static async remove(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { profileId } = req.params;

      await bookmarkService.removeBookmark(
        req.userId!,
        profileId
      );

      res.json({ message: "Bookmark removed" });
    } catch (error) {
      next(error);
    }
  }

  static async list(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const bookmarks = await bookmarkService.getBookmarks(
        req.userId!
      );

      res.json({ bookmarks });
    } catch (error) {
      next(error);
    }
  }
}
