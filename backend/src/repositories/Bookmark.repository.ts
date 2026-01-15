import { BookmarkModel } from "../models/Bookmark.model.ts";

export class BookmarkRepository {
  async add(userId: string, profileId: string) {
    return BookmarkModel.create({ userId, profileId });
  }

  async remove(userId: string, profileId: string) {
    return BookmarkModel.findOneAndDelete({ userId, profileId });
  }

  async exists(userId: string, profileId: string): Promise<boolean> {
    const count = await BookmarkModel.countDocuments({
      userId,
      profileId
    });
    return count > 0;
  }

  async findByUser(userId: string) {
    return BookmarkModel.find({ userId })
      .populate("profileId")
      .sort({ createdAt: -1 });
  }
}
