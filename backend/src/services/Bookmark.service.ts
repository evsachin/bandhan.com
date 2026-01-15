import { BookmarkRepository } from "../repositories/Bookmark.repository.ts";
import { ProfileRepository } from "../repositories/Profile.repository.ts";

export class BookmarkService {
  private bookmarkRepo = new BookmarkRepository();
  private profileRepo = new ProfileRepository();

  async addBookmark(userId: string, profileId: string) {
    const profile = await this.profileRepo.findByUserId(profileId);

    if (!profile) {
      throw new Error("Profile not found");
    }

    if (profile.userId.toString() === userId) {
      throw new Error("You cannot bookmark your own profile");
    }

    const exists = await this.bookmarkRepo.exists(userId, profileId);
    if (exists) {
      throw new Error("Profile already bookmarked");
    }

    return this.bookmarkRepo.add(userId, profileId);
  }

  async removeBookmark(userId: string, profileId: string) {
    return this.bookmarkRepo.remove(userId, profileId);
  }

  async getBookmarks(userId: string) {
    return this.bookmarkRepo.findByUser(userId);
  }
}
