import z from "zod";

export const DurationPriceSchema = z.object({
  duration: z.coerce.number(),
  price: z.coerce.number().min(1, "It should not be 0"),
});
