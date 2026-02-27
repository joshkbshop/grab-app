import z from "zod";

export const BranchSchema = z.object({
  name: z.string().min(1, "Name is required"),
  offer: z.string().min(1, "Offer is required"),
  telephone: z.string().min(1, "Telephone is required"),
  cellphone: z.string().min(1, "Cellphone is required"),
  location: z.string().min(1, "Location is required"),
});

export const BranchDeleteSchema = z.object({
  branch_id: z.string().optional(),
});
