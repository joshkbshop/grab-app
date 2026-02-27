import { Booking, BookingItem } from "./booking";
import { DurationPrice } from "./duration_price";

export interface Service {
  service_id: string;
  name: string;
  description: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  media_id: string;
  category_id: string;
  slug: string;
  Booking: Booking[];
  BookingItem: BookingItem[];
  DurationPrice: DurationPrice[];
}

export interface ServiceDataID {
  data: {
    service_id: string;
    name: string;
    description: string;
    is_deleted: boolean;
    created_at: unknown;
    updated_at: unknown;
    media_id: string;
    category_id: string;
    slug: string;
    Booking: Booking[];
    BookingItem: BookingItem[];
    DurationPrice: DurationPrice[];
  };
}
