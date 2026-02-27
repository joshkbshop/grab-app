import { Role } from "./role";

export interface Permission {
  permissoin_id: string;
  name: string;
  description: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  Role: Role[];
}
