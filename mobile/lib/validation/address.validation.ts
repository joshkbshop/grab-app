import z from "zod";

export const AddressSchema = z.object({
  address_line_1: z.string().min(1, "Address Line 1 is required").trim(),
  address_line_2: z.string().trim().optional(),
  province: z.string().min(1, "Province is required").trim(),
  city: z.string().min(1, "City is required").trim(),
  zip_code: z.string().min(1, "Zipcode is required").trim(),
});
