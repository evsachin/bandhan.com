import { Schema, model, Document, Types } from "mongoose";

export interface IProfile extends Document {
  userId: Types.ObjectId;
  fullName: string;
  age: number;
  gender: string;
  profession: string;
  caste: string;
  place: string;
  salary: number;
  bio?: string;
  photos: string[];
  biodataPdfUrl?: string | null;
  biodataPdfPublicId?: string | null;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProfileSchema = new Schema<IProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    fullName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    profession: { type: String, required: true },
    caste: { type: String, required: true },
    place: { type: String, required: true },
    salary: { type: Number, required: true },
    bio: { type: String },
    photos: { type: [String], default: [] },
    biodataPdfUrl: { type: String },
    biodataPdfPublicId: { type: String },
    isCompleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);
ProfileSchema.index({ gender: 1 });
ProfileSchema.index({ profession: 1 });
ProfileSchema.index({ caste: 1 });
ProfileSchema.index({ place: 1 });
ProfileSchema.index({ salary: 1 });

export const ProfileModel = model<IProfile>("Profile", ProfileSchema);
