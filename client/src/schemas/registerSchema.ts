import { z } from "zod";

// 1. Define the validation schema
export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long"),
  
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format"),
  
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
});

// 2. Export the TypeScript type inferred from the schema
export type RegisterValues = z.infer<typeof registerSchema>;