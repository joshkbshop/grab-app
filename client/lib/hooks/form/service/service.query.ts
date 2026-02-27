import useFormQuery from "@/lib/hooks/useQuery";
import { ServiceData } from "@/lib/interface/result";

interface GetServiceParam {
  orderBy: string;
  sortBy: string;
  authorization?: string | null;
  limit: number;
  search?: string;
  after?: string | null;
  slug?: string | null;
}

export const useGetService = ({
  orderBy,
  sortBy,
  authorization,
  limit,
  after,
  slug,
  search,
}: GetServiceParam) => {
  return useFormQuery<ServiceData>({
    key: ["Service", orderBy, sortBy, limit, after, slug],
    url: `maintenance/category/services/getAllServices`,
    headers: {
      Authorization: `Bearer ${authorization}`,
    },
    params: {
      sortBy,
      orderBy,
      limit,
      search,
      after,
      category: slug ?? null,
    },
  });
};
