import { SurveySchema } from "@/lib/validation/survey.validation";
import {
  CreateSurvey,
  GetAllSurveys,
  GetSurveyById,
} from "@/services/survey.service";
import { Request, Response } from "express";

export const getAllSurveys = async (request: Request, response: Response) => {
  const start = Date.now();
  const {
    date_end_time = "",
    date_start_time = "",
    orderBy = "",
    sortBy = "",
    after = "",
    limit = "10",
    status = "",
    search = "",
  } = request.query;

  try {
    const result = await GetAllSurveys({
      date_end_time: date_end_time as string,
      date_start_time: date_start_time as string,
      after: after as string,
      filter: {
        orderBy: orderBy as string,
        sortBy: sortBy as "asc" | "desc",
        search: search as string,
      },
      first: parseInt(limit as string),
      status: status as string,
    });

    const end = Date.now();
    console.log(
      `[GetAllSurvey] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
    );
    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
};

export const getSurveyById = async (request: Request, response: Response) => {
  const id = String(request.params.id);

  try {
    const result = await GetSurveyById(id);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
};

export const createSurvey = async (request: Request, response: Response) => {
  try {
    const id = String(request.params.id);

    const body = request.body;

    const parsedData = SurveySchema.safeParse(body);

    const result = await CreateSurvey(id, parsedData.data);
    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
};
