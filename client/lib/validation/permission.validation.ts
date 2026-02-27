import z from "zod";

export const PermissionSchema = z.object({
  role_id: z.string().min(1, "Role ID is required"),
  permission: z.array(z.string()).min(1, "At least one permission is required"),
});
