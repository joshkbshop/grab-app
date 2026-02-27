import { Service } from "./service";

export interface Category {
  category_id: string;
  name: string;
  image: string;
  slug: string;
  is_deleted: boolean;
  created_at: unknown;
  updated_at: unknown;
  Service: Service[];
}

export interface Categories {
  data: Category;
}
