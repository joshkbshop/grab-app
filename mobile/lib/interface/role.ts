import { Permission } from "./permission";
import { User } from "./user";

export interface Role {
  role_id: string;
  name: string;
  slug: string;
  description: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  Permission: Permission[];
  user: User[];
}

export interface RoleData {
  success: boolean;
  data: {
    role_id: string;
    name: string;
    slug: string;
    description: string;
    is_deleted: boolean;
    created_at: unknown;
    updated_at: unknown;
    Permission: Permission[];
    user: User[];
  };
}
