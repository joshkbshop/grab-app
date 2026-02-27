import z from "zod";

export const SurveySchema = z.object({
  heard_about_us: z.string().min(1, "This field is required"),
  staff_feedback: z.string().min(1, "Please select a staff feedback option"),
  therapist_feedback: z
    .string()
    .min(1, "Please select a therapist feedback option"),
  cleanliness_rating: z.string().min(1, "Please select a cleanliness rating"),
  overall_satisfaction: z
    .string()
    .min(1, "Please select an overall satisfaction rating"),
  recommend_likelihood: z
    .string()
    .min(1, "Please select a recommendation option"),
  comments: z.string().optional(),
});
