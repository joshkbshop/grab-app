import { off } from "process";
import z from "zod";

export const BookingSchema = z.object({
  status: z.string().default("pending"),
  branch_id: z.string().min(1, "Branch is required").trim(),
  service_id: z.string().min(1, "Service is required").trim(),
  user_id: z.string().min(1, "User is required").trim(),
  amount: z.coerce.number(),
  type: z.string().min(1, "Booking type is required").trim(),
});

export const AddBookingItem = z.object({
  duration_price_id: z.string().min(1, "Extra duration is required"),
});

export const BookingUpdateStatus = z.object({
  status: z.string(),
  booking_id: z.string(),
});

export const BookingTherapist = z.object({
  booking_id: z.string(),
  user_id: z.string(),
});

export const CreateBooking = z
  .object({
    customer_id: z.string().min(1, "Customer ID is required"),
    branch_id: z.string().min(1, "Branch is required"),

    schedule_start_time: z.string().min(1, "Schedule start time is required"),
    duration: z.number().min(0, "Duration is required"),

    service: z.enum(["salon", "massage"], {
      error: "Service is required",
    }),
    type: z.enum(["in-house", "home-service"]).optional(),

    service_id: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // massage flow
    if (data.service === "massage") {
      if (!data.type) {
        ctx.addIssue({
          path: ["type"],
          message: "massage type is required",
          code: "custom",
        });
      }

      if (data.type && !data.service_id) {
        ctx.addIssue({
          path: ["service_id"],
          message: "massage service is required",
          code: "custom",
        });
      }
    }

    // salon flow
    if (data.service === "salon") {
      if (!data.service_id) {
        ctx.addIssue({
          path: ["service_id"],
          message: "salon service is required",
          code: "custom",
        });
      }

      if (data.type) {
        ctx.addIssue({
          path: ["massage_type"],
          message: "massage type is not applicable for salon service",
          code: "custom",
        });
      }
    }
  });

export const AssignYouSelf = z.object({
  user_id: z.string().min(1, "Therapist User Id is requirerd"),
});
