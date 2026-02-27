import { Booking } from "./booking";
import { DeviceSession } from "./deviceSession";
import { Logs } from "./logs";
import { Profile } from "./profile";
import { Role } from "./role";

export interface User {
  user_id: string;
  email: string;
  password: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  is_active: boolean;
  role_id: string;
  CustomerBooking: Booking[];
  TherapistBooking: Booking[];
  Profile: Profile;
  Role: Role;
}

export interface UsersByID {
  success: boolean;
  data: {
    user_id: string;
    email: string;
    password: string;
    is_deleted: boolean;
    created_at: string;
    updated_at: string;
    is_active: boolean;
    role_id: string;
    CustomerBooking: Booking[];
    TherapistBooking: Booking[];
    Profile: Profile;
    Role: Role;
    Logs: Logs[];
    DeviceSessions: DeviceSession[];
  };
}

export interface UserID {
  data: {
    user_id: string;
    email: string;
    password: string;
    is_deleted: boolean;
    created_at: string;
    updated_at: string;
    is_active: boolean;
    role_id: string;
    CustomerBooking: Booking[];
    TherapistBooking: Booking[];
    Profile: Profile;
    Role: Role;
    Logs: Logs[];
    DeviceSessions: DeviceSession[];
  };
}
