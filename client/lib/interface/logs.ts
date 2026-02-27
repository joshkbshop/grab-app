import { User } from "./user";

export interface Logs {
  logs_id: string;
  action: string;
  description: string;
  created_at: string;
  user_id: string;
  user: User;
}
