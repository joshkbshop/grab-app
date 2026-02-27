import { Request, Response } from "express";
import {
  GetAllBookings,
  CreateBooking,
  GetBookingById,
  UpdateBookingStatus,
  AddOnBookingToItem,
  TherapistToBooking,
  AssignYourSelf,
} from "@/services/booking.service";
import { BookingSchema } from "@/lib/validation/booking.validation";

export async function getAllBooking(request: Request, response: Response) {
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
      user_id = "",
      status = "",
      type = "",
      schedule_end_time = "",
      schedule_start_time = "",
      branch_id = "",
    } = request.query;

    let result;

    result = await GetAllBookings({
      filter: {
        orderBy: orderBy as string,
        search: search as string,
        sortBy: sortBy as "asc" | "desc",
      },
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
      type: type ? (type as string) : undefined,
      status: status ? (status as string) : undefined,
      schedule_end_time: schedule_end_time
        ? (schedule_end_time as string)
        : undefined,
      schedule_start_time: schedule_start_time
        ? (schedule_start_time as string)
        : undefined,
      branch_id: branch_id as string,
      user_id: user_id as string,
    });

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getAllBokingById(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await GetBookingById(id);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createBooking(request: Request, response: Response) {
  try {
    const body = request.body;
    const parsedData = BookingSchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }
    const result = await CreateBooking(parsedData.data);

    console.log("result: ", result);

    return response.status(201).json({
      data: result,
      message: "Booking created successfully",
      status: 201,
    });
  } catch (error) {
    console.log(error);
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateBookingStatus(
  request: Request,
  response: Response,
) {
  try {
    const id = request.params.id;

    const body = request.body;

    const result = await UpdateBookingStatus(body, id);

    return response.status(201).json({
      data: result,
      message: "Booking status updated successfully",
      status: 201,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function addAddOnToBooking(request: Request, response: Response) {
  try {
    const id = request.params.id;

    const body = request.body;

    const result = await AddOnBookingToItem(id, body);

    return response.status(201).json({
      data: result,
      message: "Added Add-On successfully",
      status: 201,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateBookingTherapist(
  request: Request,
  response: Response,
) {
  try {
    const id = request.params.id;

    const body = request.body;

    const result = await TherapistToBooking(id, body);

    return response.status(201).json({
      data: result,
      message: "Added Therapist successfully",
      status: 201,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function assignyourself(request: Request, response: Response) {
  try {
    const id = String(request.params.id);
    const body = request.body;
    const result = await AssignYourSelf(id, body.user_id);

    return response.status(201).json({
      data: result,
      message: "Added Therapist successfully",
      status: 201,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}
