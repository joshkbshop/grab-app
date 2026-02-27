import z from "zod";

export const DurationPriceSchema = z.object({
  duration: z.coerce.number(),
  price: z.coerce.number(),
});
