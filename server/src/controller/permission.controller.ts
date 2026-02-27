import { Request, Response } from "express";
import {
  CreatePermission,
  GetAllPermission,
  GetPermissionById,
  GetPermissionByRoleId,
  RolePermissionConnection,
} from "@/services/permission.service";
import { PermissionSchema } from "@/lib/validation/permission.validation";

export async function getAllPermission(request: Request, response: Response) {
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
    } = request.query;

    const result = await GetAllPermission({
      filter: {
        orderBy: orderBy as string,
        search: search as string,
        sortBy: sortBy as "asc" | "desc",
      },
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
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

export async function getPermissionByRoleId(
  request: Request,
  response: Response
) {
  try {
    const slug = String(request.query.slug);

    const result = await GetPermissionByRoleId(slug);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createPermission(request: Request, response: Response) {
  const body = request.body;
  const parsedData = PermissionSchema.safeParse(body);

  if (!parsedData.success) {
    return response.status(400).json({
      message: parsedData.error.issues,
      status: 400,
    });
  }

  const result = await CreatePermission(parsedData.data);

  return response.status(201).json({
    data: result,
    message: "Permission created successfully",
    status: 201,
  });
}

export async function connectRolePermission(  
  request: Request,
  response: Response
) {
  const { permission } = request.body;
  const role_id = request.params.id;

  console.log(permission);

  if (!role_id) {
    return response.status(400).json({
      message: "Role ID is required",
    });
  }

  try {
    const updatedRole = await RolePermissionConnection({
      permission,
      role_id,
    });

    return response.status(200).json({
      message: "Role permissions updated successfully",
      data: updatedRole,
    });
  } catch (error) {
    return response.status(500).json({ message: "Internal Server Error" });
  }
}
