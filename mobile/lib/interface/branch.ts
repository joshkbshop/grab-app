import { Booking } from "./booking";

export interface Branch {
  branch_id: string;
  name: string;
  location: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  cellphone: string;
  telephone: string;
  offer: string;
  slug: string;
  Booking: Booking[];
  media_id: string;
}
