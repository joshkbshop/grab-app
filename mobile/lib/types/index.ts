import {
  AuthRegister,
  AuthSchema,
  ClientSchema,
  ResetPasswordSchema,
  TherapistSchema,
} from "@/lib/validation/auth.valdation";
import {
  AddBookingItem,
  AssignYouSelf,
  BookingTherapist,
  BookingUpdateStatus,
  CreateBooking,
} from "@/lib/validation/booking.validation";
import {
  BranchDeleteSchema,
  BranchSchema,
} from "@/lib/validation/branch.validation";
import { RoleDeleteSchema, RoleSchema } from "@/lib/validation/role.validation";
import {
  CreateServiceSchema,
  ServiceSchema,
  UpdateServiceSchema,
} from "@/lib/validation/service.validation";
import { z } from "zod";
import {
  ApplicationRemarks,
  ApplicationSchema,
  ApplicationStatus,
} from "../validation/application.validation";
import {
  CreateProductSchema,
  DeleteProductSchema,
  ProductSchema,
  UpdateProductSchema,
} from "../validation/product.validation";

import { PermissionSchema } from "@/lib/validation/permission.validation";
import {
  ProfileAvatar,
  ProfileStatus,
  Profile,
} from "@/lib/validation/profile.validation";
import {
  UserDeleteSchema,
  RegisterSchema as UserRegistration,
  UserSchema,
} from "@/lib/validation/user.validation";
import { SurveySchema } from "../validation/survey.validation";

export type CreateServiceFormField = z.infer<typeof CreateServiceSchema>;
export type ServiceFormField = z.infer<typeof ServiceSchema>;
export type BranchFormField = z.infer<typeof BranchSchema>;
export type AuthFormField = z.infer<typeof AuthSchema>;
export type ProductFormField = z.infer<typeof ProductSchema>;
export type RolesFormField = z.infer<typeof RoleSchema>;
export type RegisterTherapistFormField = z.infer<typeof TherapistSchema>;
export type RegistClientFormField = z.infer<typeof ClientSchema>;
export type UpdateServieFormField = z.infer<typeof UpdateServiceSchema>;
export type AddOnFormField = z.infer<typeof AddBookingItem>;
export type BookingUpdateStatusField = z.infer<typeof BookingUpdateStatus>;
export type BookingAddTherapistFormField = z.infer<typeof BookingTherapist>;
export type ApplicationStatusFormField = z.infer<typeof ApplicationStatus>;
export type ApplicationFormField = z.infer<typeof ApplicationSchema>;
export type BranchDeleteFormField = z.infer<typeof BranchDeleteSchema>;
export type ApplicationRemarksField = z.infer<typeof ApplicationRemarks>;
export type DeleteProductFormField = z.infer<typeof DeleteProductSchema>;
export type UpdateProductFormField = z.infer<typeof UpdateProductSchema>;
export type CreateProductFormField = z.infer<typeof CreateProductSchema>;
export type PermissionFormField = z.infer<typeof PermissionSchema>;
export type UserRegistrationFormField = z.infer<typeof UserRegistration>;
export type UserActivationFormField = z.infer<typeof UserDeleteSchema>;
export type SurveyFormField = z.infer<typeof SurveySchema>;
export type ProfielStatusFormField = z.infer<typeof ProfileStatus>;
export type UserPasswordFormField = z.infer<typeof UserSchema>;
export type ProfileAvatarFormField = z.infer<typeof ProfileAvatar>;
export type AuthRegisterFormField = z.infer<typeof AuthRegister>;
export type CreateBookingFormField = z.infer<typeof CreateBooking>;
export type AssignYouSelfFormField = z.infer<typeof AssignYouSelf>;
export type ResetPasswordFormField = z.infer<typeof ResetPasswordSchema>;
export type RoleDeleteFormField = z.infer<typeof RoleDeleteSchema>;
export type RoleEditFormField = z.infer<typeof RoleSchema>;
export type ProfileField = z.infer<typeof Profile>;
