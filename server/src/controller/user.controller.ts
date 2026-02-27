import { Request, Response } from "express";
import {
  GetAllUsers,
  GetUserById,
  CreateUser,
  UserSafeDelete,
  UserActivation,
  UpdateActivation,
  UpdateUserPassword,
} from "@/services/user.service";
import { RegisterSchema, UserSchema } from "@/lib/validation/user.validation";
import { prisma } from "@/lib/prisma";

export async function getAllUser(request: Request, response: Response) {
  const start = Date.now();
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
      role = "",
      active = "",
      date_start_time = "",
      date_end_time = "",
    } = request.query;

    const result = await GetAllUsers({
      filter: {
        orderBy: orderBy as string,
        search: search as string,
        sortBy: sortBy as "asc" | "desc",
      },
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
      role: role as string,
      date_start_time: date_start_time as string,
      date_end_time: date_end_time as string,
      active: active as unknown as boolean,
    });
    const end = Date.now();
    console.log(
      `[GetAllUsers] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
    );
    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getAllUserById(request: Request, response: Response) {
  try {
    const start = Date.now();
    const id = String(request.params.id);

    const result = await GetUserById(id);

    const end = Date.now();
    console.log(
      `[GetAllUsers] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
    );

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
  }
}

export async function createUserAccount(request: Request, response: Response) {
  try {
    const body = request.body;
    const parsedData = RegisterSchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const result = await CreateUser(parsedData.data);

    return response.status(201).json({
      data: result,
      message: "User created successfully",
      status: 201,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateSafeDelete(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid user ID" });
    }

    const data = await UserSafeDelete(id);

    if (!data) {
      return response.status(404).json({ message: "User not found" });
    }

    return response.status(200).json({
      data,
      message: "User was safely deleted",
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function userActivation(request: Request, response: Response) {
  try {
    const id = String(request.query.token);

    const result = await UserActivation(id);

    return response.status(200).json({
      data: result,
      message: "User account is activated",
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function userUpdateActivation(
  request: Request,
  response: Response,
) {
  try {
    const id = String(request.params.id);
    const body = request.body;

    const result = await UpdateActivation(id, body);

    return response.status(200).json({
      data: result,
      message: "User account is activated",
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateUserPassword(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const body = request.body;

    const result = await UpdateUserPassword(id, body.password);

    return response.status(200).json({
      data: result,
      message: "User account is activated",
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}
