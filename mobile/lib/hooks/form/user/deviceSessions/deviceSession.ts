import useFormQuery from "@/lib/hooks/useQuery";
import { DeviceSessionData } from "@/lib/interface/result";

interface GetDeviceSessionsParam {
  orderBy: string;
  sortBy: string;
  authorization?: string | null;
  limit: number;
  user_id: string;
}

export const useGetDeviceSession = ({
  limit,
  orderBy,
  sortBy,
  authorization,
  user_id,
}: GetDeviceSessionsParam) => {
  return useFormQuery<DeviceSessionData>({
    key: ["DeviceSessions", limit, orderBy, sortBy, authorization, user_id],
    url: `maintenance/deviceSession`,
    headers: {
      "x-api-version": "2025-11-25",
      "x-api-key": "testing",
      Authorization: `Bearer ${authorization}`,
    },
    params: {
      user_id,
      limit,
      orderBy,
      sortBy,
    },
  });
};
