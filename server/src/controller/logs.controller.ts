import { GetAllUserLogsById } from "@/services/logs.service";
import { Request, Response } from "express";

export async function getAllUserLogById(request: Request, response: Response) {
  try {
    const { user_id, type } = request.query;

    const result = await GetAllUserLogsById({
      user_id,
      type,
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
