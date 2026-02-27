import z, { ZodBase64 } from "zod";
import { DurationPriceSchema } from "./duration_price.validation";

export const ServiceSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().trim().optional(),
});

export const CreateServiceSchema = ServiceSchema.extend({
  duration_price: z.array(DurationPriceSchema).min(1, "At least one"),
  category_id: z.string().min(1, "Category is required"),
});

export const DeleteServiceSchema = z.object({
  service_id: z.string().min(1, "Service ID is required"),
});

export const UpdateServiceSchema = z
  .object({
    service_id: z.string().min(1, "Service ID is required"),
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
  })
  .extend({
    duration_price: z
      .array(DurationPriceSchema)
      .min(1, "At least one duration price"),
  });
