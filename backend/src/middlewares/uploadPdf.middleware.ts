import multer from "multer"

const storage = multer.memoryStorage();

export const uploadPdf = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      cb(new Error("Only PDF files are allowed"));
    } else {
      cb(null, true);
    }
  },
  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB
  }
});
