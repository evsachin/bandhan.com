import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.routes.ts";
import profileRoutes from "./routes/profile.routes.ts";
import bookmarkRoutes from "./routes/bookmark.routes.ts";
import {errorHandler} from "./middlewares/errorHandler.ts";

const app = express()

app.use(cors())
app.use(express.json())

app.use("/auth", authRoutes);
app.use(errorHandler);
app.use("/profiles", profileRoutes);
app.use("/bookmarks", bookmarkRoutes);



export default app
