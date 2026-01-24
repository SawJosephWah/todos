import { z } from "zod";

export const profileUpdateSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long"),
  
  email: z
    .string()
    .email("Please enter a valid email address"),

  password: z
    .string()
    .refine((val) => val.length === 0 || val.length >= 8, {
      message: "Password must be at least 8 characters if you are changing it",
    })
    .optional(),
});

export type ProfileUpdateValues = z.infer<typeof profileUpdateSchema>;