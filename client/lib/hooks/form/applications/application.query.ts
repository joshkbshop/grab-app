import { Application, ApplicationByID } from "@/lib/interface/application";
import useFormQuery from "../../useQuery";
import { ApplicationData } from "@/lib/interface/result";

interface GetApplicationParam {
  orderBy: string;
  sortBy: string;
  authorization?: string | null;
  limit: number;
  after?: string | undefined | null;
  status?: string;
  date_start_time?: string;
  date_end_time?: string;
  search?: string;
}

export const useGetApplications = ({
  limit,
  orderBy,
  sortBy,
  authorization,
  after,
  status,
  date_start_time,
  date_end_time,
  search,
}: GetApplicationParam) => {
  return useFormQuery<ApplicationData>({
    key: [
      "Application",
      sortBy,
      orderBy,
      after,
      limit,
      status,
      date_start_time,
      date_end_time,
      search,
    ],
    url: "applications/getAllApplications",
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    params: {
      sortBy,
      orderBy,
      limit,
      after,
      status,
      date_start_time,
      date_end_time,
      search,
    },
  });
};

interface Props {
  id: string | string[] | undefined;
  authorization?: string | null;
}

export const useGetApplicationById = ({ id, authorization }: Props) => {
  return useFormQuery<ApplicationByID>({
    key: ["ApplicationID", id],
    url: `applications/getApplicationById/${id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  });
};
