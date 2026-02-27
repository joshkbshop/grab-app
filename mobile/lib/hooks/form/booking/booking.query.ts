import useFormQuery from "@/lib/hooks/useQuery";
import { BookIDData, BookingData } from "@/lib/interface/result";

interface GetBookingParams {
  orderBy: string;
  sortBy: string;
  search?: string;
  authorization?: string | null;
  after?: string | undefined | null;
  limit: number;
  schedule_start_time?: string | null;
  schedule_end_time?: string | null;
  type?: string;
  status?: string;
  branch_id?: string;
  user_id?: string;
}
export const useGetBooking = ({
  orderBy,
  sortBy,
  search,
  authorization,
  after,
  limit,
  schedule_end_time,
  schedule_start_time,
  status,
  type,
  branch_id,
  user_id,
}: GetBookingParams) => {
  return useFormQuery<BookingData>({
    key: [
      "Bookings",
      orderBy,
      sortBy,
      status,
      schedule_end_time,
      schedule_start_time,
      type,
      after,
      search,
      branch_id,
      user_id,
    ],
    enabled: !!authorization,
    url: "bookings/getAllBooking",
    headers: {
      "x-api-version": "2025-11-25",
      "x-api-key": "test",
      Authorization: `Bearer ${authorization}`,
    },
    params: {
      sortBy,
      orderBy,
      limit,
      after,
      schedule_end_time,
      schedule_start_time,
      status,
      type,
      branch_id,
      user_id,
    },
  });
};

interface GetBookingIdParams {
  id: string | string[] | undefined;
  authorization?: string | null;
}

export const useBookingId = ({ id, authorization }: GetBookingIdParams) => {
  return useFormQuery<BookIDData>({
    key: ["Bookings", id],
    url: `bookings/getBookingById/${id}`,
    enabled: !!id,
    headers: {
      "x-api-version": "2025-11-25",
      "x-api-key": "test",
      Authorization: `Bearer ${authorization}`,
    },
  });
};
