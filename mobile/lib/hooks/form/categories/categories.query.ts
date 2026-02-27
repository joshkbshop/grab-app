import { Categories } from "@/lib/interface/category";
import useFormQuery from "../../useQuery";

interface GetCategoryParams {
  authorization?: string | null;
  slug: string;
}

export const useGetCategory = ({ authorization, slug }: GetCategoryParams) => {
  return useFormQuery<Categories>({
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    key: ["Category", slug],
    url: `maintenance/category/getCategoryById/${slug}`,
  });
};
