import { ProductData } from "@/lib/interface/result";
import useFormQuery from "../../useQuery";

interface GetProductParam {
  orderBy: string;
  sortBy: string;
  search?: string;
  authorization?: string | null;
  limit: number;
  after?: string | null;
}

export const useGetProduct = ({
  limit,
  orderBy,
  sortBy,
  authorization,
  search,
  after,
}: GetProductParam) => {
  return useFormQuery<ProductData>({
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION!,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY!,
      Authorization: `Bearer ${authorization}`,
    },
    key: ["Products", sortBy, orderBy, after, search],
    url: "products/getAllProduct",
    params: {
      limit,
      sortBy,
      orderBy,
      after,
      search,
    },
  });
};
