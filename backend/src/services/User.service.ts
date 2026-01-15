import bcrypt from "bcrypt";
import { UserRepository } from "../repositories/User.repository.ts";
import { generateToken } from "../utils/jwt.ts";

export class UserService {
  private userRepository = new UserRepository();

  async registerUser(
    email: string,
    mobile: string,
    password: string
  ) {
    const existingEmail = await this.userRepository.findByEmail(email);
    if (existingEmail) {
      throw new Error("Email already registered");
    }

    const existingMobile = await this.userRepository.findByMobile(mobile);
    if (existingMobile) {
      throw new Error("Mobile already registered");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    return this.userRepository.create({
      email,
      mobile,
      passwordHash
    });
  }

  async loginUser(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    const token = generateToken({ userId: user._id.toString() });

    return {
      token,
      userId: user._id
    };
  }

}
