import { Product } from "./product";
import { Service } from "./service";

export interface Media {
  media_id: string;
  url: string;
  type: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  profile_id: string;
  Product: Product[];
  Service: Service[];
}
