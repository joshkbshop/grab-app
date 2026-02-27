import { User } from "./user";

export interface Logs {
  success: boolean;
  data: {
    logs_id: string;
    action: string;
    type: string;
    created_at: string;
    user_id: string;
    user: User;
  };
}
