import z from "zod";

export const RoleSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().min(1, "Description is required").trim(),
});

export const ProfileStatus = z.object({
  status: z.enum(["Avialability", "Idle", "Do not disturb", "Offline"], {
    error:
      "Status must be one of: Availability, Idle, Do not disturb, or Offline.",
  }),
});

export const RoleDeleteSchema = z.object({
  role_id: z.string().min(1, "Role ID is required"),
});
