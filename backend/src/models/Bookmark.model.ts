import { Schema, model, Document, Types } from "mongoose";

export interface IBookmark extends Document {
  userId: Types.ObjectId;
  profileId: Types.ObjectId;
  createdAt: Date;
}

const BookmarkSchema = new Schema<IBookmark>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    profileId: {
      type: Schema.Types.ObjectId,
      ref: "Profile",
      required: true
    }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

/**
 * Prevent duplicate bookmarks
 */
BookmarkSchema.index({ userId: 1, profileId: 1 }, { unique: true });

export const BookmarkModel = model<IBookmark>(
  "Bookmark",
  BookmarkSchema
);
