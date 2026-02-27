import { GetAllDeviceSessionsByUserId } from "@/services/deviceSession.service";
import { Request, Response } from "express";

export async function getAllDeviceSession(
  request: Request,
  response: Response,
) {
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
      user_id = "",
    } = request.query;

    const result = await GetAllDeviceSessionsByUserId({
      filter: {
        orderBy: orderBy as string,
        sortBy: sortBy as string,
        search: search as string,
      },
      user_id: user_id as string,
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
    });

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return response.status(500).json({ message: "Internal Server Error" });
  }
}
