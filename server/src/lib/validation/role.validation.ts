import z from "zod";

export const RoleSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().min(1, "Description").trim(),
});
