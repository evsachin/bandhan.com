import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().min(2),
  age: z.number().min(18),
  gender: z.string(),
  profession: z.string(),
  caste: z.string(),
  place: z.string(),
  salary: z.number(),
  bio: z.string().optional(),
  photos: z.array(z.string()).optional()
});
