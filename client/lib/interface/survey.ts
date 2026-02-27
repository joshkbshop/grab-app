import { Booking } from "./booking";
import { Branch } from "./branch";
import { User } from "./user";

export interface Survey {
  survey_id: string;
  survey_no: string;
  therapist_feedback: string;
  comments: string;
  head_about_us: string;
  service_id: string;
  booking_id: string;
  customer_id: string;
  therapist_id: string;
  branch_id: string;
  is_deleted: boolean;
  status: string;
  created_at: string;
  updated_at: string;
  customer: User;
  therapist: User;
  branch: Branch;
  booking: Booking;
}

export interface SurveyWData {
  success: boolean;
  data: Survey;
}
