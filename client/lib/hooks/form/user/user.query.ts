import { UserData } from "@/lib/interface/result";
import { User, UsersByID } from "@/lib/interface/user";
import useFormQuery from "../../useQuery";

interface GetUserParam {
  orderBy: string;
  sortBy: string;
  authorization?: string | null;
  limit: number;
  after?: string | null;
  date_start_time?: string;
  date_end_time?: string;
  role?: string | null;
  search?: string | null;
  active?: boolean | null;
}

interface GetUserByIdParam {
  authorization?: string | null;
  user_id?: string | null;
  active?: boolean | null;
}

export const useGetUsers = ({
  orderBy,
  limit,
  sortBy,
  authorization,
  after,
  date_end_time,
  date_start_time,
  role,
  search,
  active,
}: GetUserParam) => {
  return useFormQuery<UserData>({
    key: [
      "User",
      orderBy,
      sortBy,
      limit,
      after,
      date_start_time,
      date_end_time,
      role,
      search,
      active,
    ],
    url: "users/getAllUsers",
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    params: {
      sortBy,
      orderBy,
      after,
      limit,
      date_end_time,
      date_start_time,
      role,
      search,
      active,
    },
  });
};

export const useGetUserById = ({
  authorization,
  user_id,
  active,
}: GetUserByIdParam) => {
  return useFormQuery<UsersByID>({
    key: ["User", user_id, active],
    url: `users/getUserById/${user_id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    params: {
      user_id,
    },
  });
};
