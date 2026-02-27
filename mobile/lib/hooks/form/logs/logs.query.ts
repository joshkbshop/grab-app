import { Logs } from "@/lib/interface/logs";
import useFormQuery from "../../useQuery";

interface GetUserLogsParam {
  user_id: string;
  authorization?: string | null;
  type: string;
}

export const useGetUserByLogs = ({
  type,
  user_id,
  authorization,
}: GetUserLogsParam) => {
  return useFormQuery<Logs>({
    key: [`UserLogs`, type, user_id],
    url: `user/logs/getUsersLogs/${user_id}`,
    headers: {
      "x-api-version": "2025-11-25",
      "x-api-key": "testing",
      Authorization: `Bearer ${authorization}`,
    },
    params: { type: type },
  });
};
