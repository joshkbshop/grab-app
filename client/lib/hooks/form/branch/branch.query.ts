import { BranchData } from "@/lib/interface/result";
import useFormQuery from "../../useQuery";

interface GetBranchParams {
  limit: number;
  sortBy: string;
  orderBy: string;
  search?: string;
  authorization?: string | null;
  after?: string | null;
  branch_id?: string;
}

export const useGetBranch = ({
  limit,
  orderBy,
  sortBy,
  search,
  authorization,
  after,
  branch_id,
}: GetBranchParams) => {
  return useFormQuery<BranchData>({
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    key: ["Branches", sortBy, orderBy, search, limit, after, branch_id],
    url: "maintenance/branches/getAllBranches",
    params: {
      limit,
      sortBy,
      orderBy,
      search,
      after,
      branch_id,
    },
  });
};
