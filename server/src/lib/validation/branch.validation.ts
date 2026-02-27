import z from "zod";

export const BranchSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  offer: z.string().min(1, "Offer is required"),
  telephone: z.string().min(1, "Telephone is required"),
  cellphone: z.string().min(1, "Cellphone is required"),
  location: z.string().min(1, "Location is required").trim(),
});
