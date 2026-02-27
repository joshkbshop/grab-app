import { BookIDData } from "@/lib/interface/result";
import {
  AddOnFormField,
  BookingAddTherapistFormField,
  BookingUpdateStatusField,
} from "@/lib/types";
import {
  AddBookingItem,
  BookingTherapist,
  BookingUpdateStatus,
} from "@/lib/validation/booking.validation";
import { Toast } from "@ant-design/react-native";
import { SubmitHandler } from "react-hook-form";
import { id } from "zod/v4/locales";
import useFormHook from "../../useFormHook";
import useFormMutation from "../../useMutation";

interface BookingID {
  BookingDataID: BookIDData | undefined;
  authorization?: string | null;
}

export function useAddon({ BookingDataID, authorization }: BookingID) {
  const {
    handleSubmit: AddonHandleSubmit,
    setValue: addOnSetValue,
    isLoading: AddonLoading,
  } = useFormHook({
    schema: AddBookingItem,
    defaultValues: {
      duration_price_id: "",
    },
  });

  const AddOnMutation = useFormMutation({
    key: ["AddOnBooking", BookingDataID?.data.items[0].booking_item_id],
    method: "PATCH",
    url: `bookings/addBookingAddon/${BookingDataID?.data.items[0].booking_item_id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  });

  const onHandleAddOnMutation: SubmitHandler<AddOnFormField> = (data) => {
    AddOnMutation.mutate(
      {
        duration_price_id: data.duration_price_id,
      },
      {
        onSuccess: () => {
          Toast.success("Add on added successfully");
        },
        onError: (err) => {
          console.log(err);
        },
      },
    );
  };

  return {
    onHandleAddOnMutation,
    AddonHandleSubmit,
    addOnSetValue,
    AddonLoading,
  };
}

interface UpdateBookingStatus {
  id?: string | undefined;
  authorization?: string | null;
}

export function useBookingUpdateStastus({
  id,
  authorization,
}: UpdateBookingStatus) {
  const {
    handleSubmit: UpdateStatusHandleSubmit,
    setValue: UpdateStatusSetValue,
    isLoading: UdpateStatusLoading,
  } = useFormHook({
    schema: BookingUpdateStatus,
    defaultValues: {
      status: "",
      booking_id: String(id ?? ""),
    },
  });

  const UdpateStatusMutation = useFormMutation<BookingUpdateStatusField>({
    key: ["Update Booking Status", id],
    method: "PUT",
    url: `bookings/updateBookingStatus/${id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  });

  const onHandleUpdateStatus: SubmitHandler<BookingUpdateStatusField> = (
    data,
  ) => {
    UdpateStatusMutation.mutate(
      {
        booking_id: data.booking_id,
        status: data.status,
      },
      {
        onSuccess: () => {
          Toast.success("Booking Status Updated");
        },
        onError: (err) => {
          console.log("Error: ", err);
        },
      },
    );
  };

  const onHandleClientCancelBooking: SubmitHandler<BookingUpdateStatusField> = (
    data,
  ) => {
    UdpateStatusMutation.mutate(
      {
        booking_id: data.booking_id,
        status: "CANCELED",
      },
      {
        onSuccess: () => {
          Toast.success("Booking Status Updated");
        },
        onError: (err) => {
          console.log("Error: ", err);
        },
      },
    );
  };

  return {
    UpdateStatusHandleSubmit,
    UpdateStatusSetValue,
    UdpateStatusLoading,
    onHandleUpdateStatus,
    onHandleClientCancelBooking,
  };
}

interface TherapistParams {
  authorization?: string | null;
}

export function useAddTherapist({ authorization }: TherapistParams) {
  const {
    handleSubmit: TherapsitHandleSubmit,
    setValue: TherapistSetValue,
    isLoading: TherapistLoading,
  } = useFormHook({
    schema: BookingTherapist,
    defaultValues: {
      booking_id: String(id ?? ""),
      user_id: "",
    },
  });

  const AddTherapsitToBooking = useFormMutation<BookingAddTherapistFormField>({
    key: ["AddTherapist", id],
    method: "PATCH",
    url: `bookings/addBookingTherapist/${id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  });

  const onHandleTherapsitSubmit: SubmitHandler<BookingAddTherapistFormField> = (
    data,
  ) => {
    AddTherapsitToBooking.mutate(
      {
        booking_id: data.booking_id,
        user_id: data.user_id,
      },
      {
        onSuccess: () => {
          Toast.success("Assigned Therapist");
        },
        onError: (err) => {
          console.log(err);
          Toast.fail("There is something wrong when updating");
        },
      },
    );
  };

  return {
    TherapsitHandleSubmit,
    TherapistSetValue,
    TherapistLoading,
    onHandleTherapsitSubmit,
  };
}
