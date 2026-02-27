import z from "zod";

export const BookingSchema = z.object({
  status: z.string().default("PENDING"),
  branch_id: z.string().min(1, "Branch is required").trim(),
  service_id: z.string().min(1, "Service is required").trim(),
  schedule_start_time: z.coerce
    .date()
    .refine((date) => date > new Date(), "Schedule time must be in the future"),
  customer_id: z.string().min(1, "User is required").trim(),
  duration: z.coerce.number(),
  type: z.string().min(1, "Booking type is required"),
});

export const UpdateBookingSchema = z.object({
  id: z.string().min(1, "Booking ID is required"),
  status: z.string(),
});
