import useFormQuery from "../../useQuery";
import { Role, RoleData as RoleDataTherapist } from "@/lib/interface/role";
import { RoleData } from "@/lib/interface/result";

interface GetRoleParam {
  orderBy: string;
  sortBy: string;
  after?: string | null;
  limit?: number;
  authorization?: string | null;
  search?: string | null;
}

interface GetRoleTherapist {
  orderBy: string;
  sortBy: string;
  authorization?: string | null;
}

export const useGetRole = ({
  limit,
  orderBy,
  sortBy,
  after,
  authorization,
  search,
}: GetRoleParam) => {
  return useFormQuery<RoleData>({
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    enabled: !!authorization,
    key: ["RolesAndPermission", search, sortBy, orderBy, search],
    url: "maintenance/roles/getAllRoles",
    params: {
      sortBy,
      search,
      limit,
      orderBy,
      after,
    },
  });
};

export const useGetRoleTherapist = ({
  orderBy,
  sortBy,
  authorization,
}: GetRoleTherapist) => {
  return useFormQuery<RoleDataTherapist>({
    key: ["UserTherapist"],
    url: "maintenance/roles/getRoleById/therapist",
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  });
};
