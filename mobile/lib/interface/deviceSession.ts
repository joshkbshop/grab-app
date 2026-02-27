import { User } from "./user";

export interface DeviceSession {
  device_session_id: string;
  user_id: string;
  ip_address: string;
  user_agent: string;
  device_type: string;
  os: string;
  browser: string;
  device_name: string;
  is_active: boolean;
  last_seen: string;
  created_at: string;
  user: User;
}
