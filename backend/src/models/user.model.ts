import { model, Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  mobile: string;
  passwordHash: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    mobile: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    emailVerified: { type: Boolean, default: false },
    mobileVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

const UserModel = model<IUser>("User", UserSchema);

export default UserModel;
