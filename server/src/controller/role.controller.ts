import { Request, Response } from "express";
import {
  CreateRole,
  GetAllRoles,
  GetRoleById,
  RoleSafeDelete,
  RoleUpdate,
} from "@/services/role.service";
import { RoleSchema } from "@/lib/validation/role.validation";
import { socket } from "@/lib/socket";

export async function getAllRoles(request: Request, response: Response) {
  const start = Date.now();
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
    } = request.query;

    const data = await GetAllRoles({
      filter: {
        orderBy: orderBy as string,
        sortBy: sortBy as "asc" | "desc",
        search: search as string,
      },
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
    });
    const end = Date.now();
    console.log(
      `[GetAllUsers] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
    );
    return response.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getRoleById(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await GetRoleById(id);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createRole(request: Request, response: Response) {
  try {
    const body = request.body;

    const parsedData = RoleSchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const result = await CreateRole(parsedData.data);

    socket().emit("role:create", result);

    return response.status(201).json({
      data: result,
      message: "Role created Successfully",
      status: 201,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Serve Error" });
  }
}

export async function updateSafeDelete(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid role ID" });
    }

    const result = await RoleSafeDelete(id);

    if (!result) {
      return response.status(404).json({ message: "Role not found" });
    }

    socket().emit("role:delete", result);

    return response.status(200).json({
      data: result,
      message: "Role was safely deleted",
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Serve Error" });
  }
}

export async function update(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const body = request.body;

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid role ID" });
    }

    const result = await RoleUpdate(id, body);

    socket().emit("role:update", result);

    return {
      message: "Role was successfully updated",
      data: result,
    };
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Serve Error" });
  }
}
