import cloudinary from "../utils/cloudinary.ts";

export class FileUploadService {
  async uploadPdf(buffer: Buffer, publicId: string) {
    return new Promise<{ url: string; publicId: string }>(
      (resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
            resource_type: "raw",
            public_id: publicId,
            format: "pdf"
          },
          (error, result) => {
            if (error || !result) {
              reject(new Error("PDF upload failed"));
            } else {
              resolve({
                url: result.secure_url,
                publicId: result.public_id
              });
            }
          }
        ).end(buffer);
      }
    );
  }

  async deletePdf(publicId: string) {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "raw"
    });
  }
}
