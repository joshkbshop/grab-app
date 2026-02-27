import { BookingItem } from "./booking";
import { Service } from "./service";

export interface DurationPrice {
  duration_price_id: string;
  duration: number;
  price: number;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  service_id: string;
  service: Service;
}

export interface Duration_Price {
  service: {
    name: string;
  };
  duratiion: number;
  price: number;
}
