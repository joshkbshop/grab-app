import { Media } from "./media";

export interface Product {
  product_id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  created_at: unknown;
  updated_at: unknown;
  media_id: string;
  slug: string;
  media: Media[];
}
