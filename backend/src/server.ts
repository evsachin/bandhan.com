import dotenv from "dotenv";
dotenv.config();

import app from "./app.ts";
import { connectDatabase } from "./config/database.ts";

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Server runing on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
})();
