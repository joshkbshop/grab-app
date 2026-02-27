import z from "zod";
import { ProfileSchema } from "./profile.validation";
import { AddressSchema } from "./address.validation";

export const UserSchema = z.object({
  email: z.string().min(1, "Email address is required").trim(),
  password: z.string().min(1, "Password is required").trim(),
});

export const RegisterSchema = z.object({
  ...UserSchema.shape,
  ...ProfileSchema.shape,
  ...AddressSchema.shape,
  role_id: z.string().min(1, "Role ID is required"),
});
