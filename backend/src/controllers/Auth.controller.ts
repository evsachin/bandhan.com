import { type NextFunction, type Request, type Response } from "express";
import { UserService } from "../services/User.service.ts";
import { loginSchema, signupSchema } from "../validators/auth.validator.ts";

const userService = new UserService();

export class AuthController {
  static async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = signupSchema.parse(req.body);

      const user = await userService.registerUser(
        validatedData.email,
        validatedData.mobile,
        validatedData.password
      );

      res.status(201).json({
        message: "User registered successfully",
        userId: user._id,
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = loginSchema.parse(req.body);

      const result = await userService.loginUser(
        validatedData.email,
        validatedData.password
      );

      res.status(200).json({
        message: "Login successful",
        token: result.token,
        userId: result.userId,
      });
    } catch (error) {
      next(error);
    }
  }
}
