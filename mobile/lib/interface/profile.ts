import { Address } from "./address";
import { Media } from "./media";

export interface Profile {
  profile_id: string;
  first_name: string;
  last_name: string;
  phone: string;
  gender: string;
  status: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  Address: Address[];
  Media: Media;
}
