import { ProfileModel, type IProfile } from "../models/Profile.model.ts";
import { buildProfileFilter } from "./Profile.filter.ts";

export class ProfileRepository {
  async findByUserId(userId: string): Promise<IProfile | null> {
    return ProfileModel.findOne({ userId });
  }

  async create(profile: Partial<IProfile>): Promise<IProfile> {
    return ProfileModel.create(profile);
  }

  async updateByUserId(
    userId: string,
    update: Partial<IProfile>
  ): Promise<IProfile | null> {
    return ProfileModel.findOneAndUpdate({ userId }, update, { new: true });
  }

  async findAll(excludeUserId: string): Promise<IProfile[]> {
    return ProfileModel.find({ userId: { $ne: excludeUserId } });
  }

  async isProfileCompleted(userId: string): Promise<boolean> {
    const profile = await ProfileModel.findOne({ userId }, { isCompleted: 1 });
    return Boolean(profile?.isCompleted);
  }

  async findWithFilters(
    excludeUserId: string,
    query: any,
    page: number,
    limit: number
  ) {
    const filter = buildProfileFilter(query);

    filter.userId = { $ne: excludeUserId };

    const skip = (page - 1) * limit;

    const [profiles, total] = await Promise.all([
      ProfileModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),

      ProfileModel.countDocuments(filter),
    ]);

    return {
      profiles,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }
}
