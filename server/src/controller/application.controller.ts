import { Request, response, Response } from "express";

import {
  ApplicationStatus,
  CreateApplication,
  GetAllApplication,
  GetApplicationById,
  ApplicationRemarks,
} from "@/services/application.service";

import {
  ApplicationSchema,
  UpdateApplicationRemarks,
  UpdateApplicationStatus,
} from "@/lib/validation/application.validation";
import { ApplicationReceivedEmail } from "@/lib/email/applicationtSet";
import { getSignedUrlForKey } from "@/lib/helpers/useMulter";
import { socket } from "@/lib/socket";

export async function getAllApplication(request: Request, response: Response) {
  try {
    const {
      search = "",
      limit = "20",
      after = "",
      sortBy = "",
      orderBy = "",
      status = "",
      date_start_time = "",
      date_end_time = "",
    } = request.query;

    const result = await GetAllApplication({
      filter: {
        orderBy: orderBy as string,
        search: search as string,
        sortBy: sortBy as "asc" | "desc",
      },
      status: status ? (status as string) : undefined,
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
      date_start_time: date_start_time
        ? (date_start_time as string)
        : undefined,
      date_end_time: date_end_time ? (date_end_time as string) : undefined,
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

export async function getApplicationById(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await GetApplicationById(id);
    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createApplication(request: Request, response: Response) {
  try {
    const parsedData = ApplicationSchema.safeParse(request.body);
    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const files = request.files as {
      resume?: Express.MulterS3.File[];
      certificates?: Express.MulterS3.File[];
    };

    const resumeFile = files?.resume?.[0];
    const certificateFiles = files?.certificates ?? [];

    if (!resumeFile) {
      return response.status(400).json({
        message: "Resume file is required",
        status: 400,
      });
    }

    const signedResumeUrl = await getSignedUrlForKey(resumeFile.key);
    const signedCertificates = await Promise.all(
      certificateFiles.map(async (file) => ({
        url: await getSignedUrlForKey(file.key),
        type: file.mimetype,
      })),
    );

    const dataToSave = {
      ...parsedData.data,

      resume_url: signedResumeUrl,
      resume_type: resumeFile.mimetype,

      certificates: signedCertificates,
    };
    const result = await CreateApplication(dataToSave);

    await ApplicationReceivedEmail({
      to: result.email,
      name: `${result.first_name} ${result.last_name}`,
    });

    socket().emit("application:create", result);

    return response.status(201).json({
      data: result,
      message: "Application created successfully",
      status: 201,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateApplicationStatus(
  request: Request,
  response: Response,
) {
  try {
    const id = String(request.params.id);

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid application id" });
    }

    const body = request.body;

    const parsedData = UpdateApplicationStatus.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: "There is a problem while updating",
      });
    }

    const result = await ApplicationStatus(parsedData.data);

    socket().emit("application:update", result);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateApplicationRemarks(
  request: Request,
  response: Response,
) {
  try {
    const id = String(request.params.id);

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid application id" });
    }

    const body = request.body;

    const parsedData = UpdateApplicationRemarks.safeParse(body);

    const result = await ApplicationRemarks(parsedData.data);
    socket().emit("application:remakrs", result);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}
