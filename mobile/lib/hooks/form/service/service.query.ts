import useFormQuery from "@/lib/hooks/useQuery";
import { ServiceData } from "@/lib/interface/result";
import { ServiceDataID } from "@/lib/interface/service";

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

interface GetServiceByIdParam {
  id: string;
  authorization?: string | null;
}

export const useServiceById = ({ id, authorization }: GetServiceByIdParam) => {
  return useFormQuery<ServiceDataID>({
    key: ["Service ID", id],
    url: `maintenance/category/services/getServiceById/${id}`,
    enabled: !!id,
  });
};
