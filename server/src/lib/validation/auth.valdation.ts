import z from "zod";

export const AuthSchema = z.object({
  email: z.string().min(1, "Email Address is required").trim(),
  password: z.string().min(1, "Password is required").trim(),
});
