import { Request, Response } from "express";
import {
  GetProfileByUserId,
  UpdateProfile,
  UpdateProfileAvatar,
  UpdateProfileStatus,
} from "@/services/profile.service";
import {
  ProfileSchema,
  ProfileStatus,
  ProfileUpdateSchema,
} from "@/lib/validation/profile.validation";
import { socket } from "@/lib/socket";

export async function getProfileByUserID(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await GetProfileByUserId(id);

    return response.status(200).json({
      data: result,
      success: true,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateProfile(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    if (!id || id === "undefined") {
      return response.status(400).json({
        message: "Profile ID is required",
      });
    }

    const parsedData = ProfileUpdateSchema.safeParse(request.body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const result = await UpdateProfile(id, parsedData.data);

    return response.status(200).json({
      data: result,
      success: true,
    });
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error);

    return response.status(500).json({
      message: error instanceof Error ? error.message : "Internal Server Error",
    });
  }
}

export async function updateProfileStatus(
  request: Request,
  response: Response,
) {
  try {
    const id = String(request.params.id);
    const body = await request.body;

    const parsedData = await ProfileStatus.safeParse(body);

    const result = await UpdateProfileStatus(id, parsedData.data);

    return response.status(200).json({
      data: result,
      success: true,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateProfileAvatar(
  request: Request,
  response: Response,
) {
  try {
    const id = String(request.params.id);

    const file = request.file as Express.MulterS3.File;

    if (!file) {
      return response.status(400).json({
        message: "No avatar file uploaded",
      });
    }

    if (!file.mimetype.startsWith("image/")) {
      return response.status(400).json({
        message: "Only image files are allowed",
      });
    }

    const body = {
      avatar_type: file.mimetype,
      avatar_url: file.location,
    };

    const result = await UpdateProfileAvatar(id, body);

    return response.status(200).json({
      message: "Profile avatar updated successfully",
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({
      message: "Internal Server Error",
    });
  }
}
