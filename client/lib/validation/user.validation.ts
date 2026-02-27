import z from "zod";
import { ProfileSchema } from "./profile.validation";
import { AddressSchema } from "./address.validation";

export const UserSchema = z.object({
  email: z.string().min(1, "Email address is required").trim().optional(),
  password: z.string().min(1, "Password is required").trim(),
});

export const RegisterSchema = z.object({
  ...UserSchema.shape,
  ...ProfileSchema.shape,
  ...AddressSchema.shape,
  role_id: z.string().min(1, "Role is required"),
});

export const UserDeleteSchema = z.object({
  status: z.boolean(),
});

export const UserUpdateActivation = z.object({
  status: z.boolean({
    error: "Status is required",
  }),
});

export const UserPassword = z.object({
  email: z.string().optional(),
  password: z.string().min(8, "Should be minmum of 8 characters"),
});
