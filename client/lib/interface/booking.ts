import { Address } from "./address";
import { DurationPrice } from "./duration_price";
import { Service } from "./service";

type metadata = {
  status: string;
  start_time: string;
  end_time: string;
};

export interface BookingLogs {
  booking_logs_id: string;
  metadata: metadata;
  created_at: string;
  updated_at: string;
  Booking: Booking;
}

export interface Booking {
  booking_id: string;
  status: string;
  type: string;
  amount: number;
  schedule_start_time: string;
  schedule_end_time: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  branch_id: string;
  service_id: string;
  customer_id: string;
  therapist_id: string;
  items: BookingItem[];
  branch: {
    name: string;
  };
  customer: {
    email: string;
    Profile: {
      first_name: string;
      last_name: string;
      Address: Address[];
    };
  };
  therapist: {
    email: string;
    Profile: {
      first_name: string;
      last_name: string;
      Address: Address[];
    };
  };
  service: {
    name: string;
  };
  BookingLogs: BookingLogs[];
}

export interface BookingItem {
  booking_item_id: string;
  booking_id: string;
  service_id: string;
  duration_price_id: string;
  DurationPrice: DurationPrice;
  addons: BookingAddOns[];
}

export interface BookingAddOns {
  booking_item_addon_id: string;
  booking_item_id: string;
  duration_price_id: string;
  quantiy: number;
  created_at: unknown;
  BookingItem: BookingItem;
  durationPrice: DurationPrice;
}
