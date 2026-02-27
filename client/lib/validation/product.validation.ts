import z from "zod";

const FileArraySchema = z.array(z.instanceof(File));

export const ProductSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().min(1, "Description is required").trim(),
  price: z.coerce.number(),
  stock: z.coerce.number(),
});

export const DeleteProductSchema = z.object({
  product_id: z.string().min(1, "Product ID is required"),
});

export const CreateProductSchema = ProductSchema.extend({
  image: FileArraySchema.min(1, "Upload at least one product image"),
});

export const UpdateProductSchema = ProductSchema.extend({
  image: FileArraySchema.optional(),
}).extend({
  product_id: z.string().min(1, "Product ID is required"),
});
