import z from "zod";
import { DurationPriceSchema } from "./duration_price.validation";

export const ServiceSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().trim().optional(),
});

export const CreateServiceSchema = ServiceSchema.extend({
  duration_price: z.array(DurationPriceSchema),
  category_id: z.string().min(1, "Category is required"),
});

export const UdpateServiceSchema = z
  .object({
    service_id: z.string().min(1, "Service ID is required"),
    name: z.string().min(1, "Name is required"),
  })
  .extend({
    duration_price: z.array(DurationPriceSchema),
  });
