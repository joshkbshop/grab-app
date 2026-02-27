import z from "zod";

export const ProductSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().min(1, "Description is required").trim(),
  price: z.coerce.number(),
  stock: z.coerce.number(),
});
