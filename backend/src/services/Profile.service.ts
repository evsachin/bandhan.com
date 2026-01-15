import { ProfileRepository } from "../repositories/Profile.repository.ts";
import { FileUploadService } from "./FileUpload.service.ts";
import { AuditService } from "./Audit.service.ts";

export class ProfileService {
  private profileRepository = new ProfileRepository();
  private auditService = new AuditService();

  async createOrUpdateProfile(userId: string, data: any) {
    const existing = await this.profileRepository.findByUserId(userId);

    const isCompleted = Boolean(
      data.fullName &&
      data.age &&
      data.gender &&
      data.profession &&
      data.caste &&
      data.place &&
      data.salary
    );

    if (existing) {
      const result = await this.profileRepository.updateByUserId(userId, {
        ...data,
        isCompleted
      });

      await this.auditService.log(userId, "PROFILE_UPDATED");
      return result;
    }

    const result = await this.profileRepository.create({
      userId,
      ...data,
      isCompleted
    });

    await this.auditService.log(userId, "PROFILE_CREATED");
    return result;
  }

  async replaceBiodataPdf(userId: string, fileBuffer: Buffer) {
    const profile = await this.profileRepository.findByUserId(userId);
    if (!profile) throw new Error("Profile not found");

    const fileService = new FileUploadService();

    if (profile.biodataPdfPublicId) {
      await fileService.deletePdf(profile.biodataPdfPublicId);
    }

    const upload = await fileService.uploadPdf(
      fileBuffer,
      `biodata/${userId}`
    );

    const result = await this.profileRepository.updateByUserId(userId, {
      biodataPdfUrl: upload.url,
      biodataPdfPublicId: upload.publicId
    });

    await this.auditService.log(userId, "BIODATA_UPLOADED");
    return result;
  }

  async deleteBiodataPdf(userId: string) {
    const profile = await this.profileRepository.findByUserId(userId);
    if (!profile?.biodataPdfPublicId) return;

    const fileService = new FileUploadService();
    await fileService.deletePdf(profile.biodataPdfPublicId);

    const result = await this.profileRepository.updateByUserId(userId, {
      biodataPdfUrl: null,
      biodataPdfPublicId: null
    });

    await this.auditService.log(userId, "BIODATA_DELETED");
    return result;
  }

  async getProfiles(currentUserId: string) {
    return this.profileRepository.findAll(currentUserId);
  }

  async getFilteredProfiles(
  userId: string,
  query: any
) {
  const page = Number(query.page) || 1;
  const limit = Math.min(Number(query.limit) || 10, 50);

  return this.profileRepository.findWithFilters(
    userId,
    query,
    page,
    limit
  );
}

}
