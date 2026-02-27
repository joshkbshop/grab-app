import z from "zod";

export const ProfileSchema = z.object({
  first_name: z.string().min(1, "First Name is required").trim(),
  last_name: z.string().min(1, "Last Name is required").trim(),
  phone: z.string().min(1, "Phone is required").trim(),
  gender: z.string().min(1, "Gender is required").trim(),
});

export const ProfileAvatar = z.object({
  avatar: z.instanceof(File).optional(),
});

export const ProfileStatus = z.object({
  status: z.enum(["Available", "Idle", "Do_not_disturb", "Offline"], {
    error:
      "Status must be one of: Available, Idle, Do not disturb, or Offline.",
  }),
});

export const Profile = z.object({
  first_name: z.string().min(1, "First Name is required"),
  last_name: z.string().min(1, "Last Name is required"),
});
