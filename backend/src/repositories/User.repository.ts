import UserModel from "../models/user.model.ts";
import { type IUser } from "../models/user.model.ts";

export class UserRepository {
  async create(user: Partial<IUser>): Promise<IUser> {
    return UserModel.create(user);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return UserModel.findOne({ email });
  }

  async findByMobile(mobile: string): Promise<IUser | null> {
    return UserModel.findOne({ mobile });
  }

  async findById(id: string): Promise<IUser | null> {
    return UserModel.findById(id);
  }
}
