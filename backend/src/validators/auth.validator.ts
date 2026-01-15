import { z } from "zod";

export const signupSchema = z.object({
  email: z.string().email(),
  mobile: z.string().min(10).max(15),
  password: z.string().min(6)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
