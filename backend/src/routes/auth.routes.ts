import { Router } from "express";
import { AuthController } from "../controllers/Auth.controller.ts";

const router = Router();

router.post("/signup", AuthController.signup);
router.post("/login", AuthController.login);


export default router;
