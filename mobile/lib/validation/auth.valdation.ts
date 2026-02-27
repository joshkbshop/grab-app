import z from "zod";
import { ProfileSchema } from "./profile.validation";
import { AddressSchema } from "./address.validation";

export const AuthSchema = z.object({
  email: z.string().min(1, "Email Address is required").trim(),
  password: z.string().min(1, "Password is required").trim(),
});

export const AuthRegister = z.object({
  email: z.string().min(1, "Email Address is required").trim(),
});

export const TherapistSchema = AuthRegister.extend(ProfileSchema.shape)
  .extend(AddressSchema.shape)
  .extend({
    resume: z.custom<File>((file) => file instanceof File, {
      message: "Resume is required",
    }),
    remarks: z.string(),
    resume_type: z.string(),
    certificates: z.custom<File[]>(
      (files) => Array.isArray(files) && files.length > 0,
      {
        message: "Upload your certificates",
      },
    ),
  });

export const ClientSchema = AuthSchema.extend(ProfileSchema.shape)
  .extend(AddressSchema.shape)
  .extend({
    role_id: z.string().min(1, "Client Role ID is required"),
  });

export const ResetPasswordSchema = z.object({
  new_password: z.string().min(1, "New password is required"),
  confirm_password: z.string().min(1, "Confirm new password"),
});
