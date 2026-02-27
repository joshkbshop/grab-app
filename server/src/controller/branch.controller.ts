import { Request, Response } from "express";
import {
  GetAllBranch,
  BranchSafeDelete,
  CreatBranch,
  GetBranchById,
  BranchUpdate,
} from "@/services/branch.service";
import { BranchSchema } from "@/lib/validation/branch.validation";

export async function getAllBranch(request: Request, response: Response) {
  const start = Date.now();
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
    } = request.query;

    const result = await GetAllBranch({
      filter: {
        orderBy: orderBy as string,
        search: search as string,
        sortBy: sortBy as "asc" | "desc",
      },
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
    });
    const end = Date.now();
    console.log(
      `[GetAllBranches] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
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

export async function getBranchById(request: Request, response: Response) {
  try {
    const id = String(request.params.id);
    const result = await GetBranchById(id);

    return response.json(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createBranch(request: Request, response: Response) {
  try {
    const body = request.body;
    const parsedData = BranchSchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const result = await CreatBranch(parsedData.data);

    return response.status(201).json({
      data: result,
      message: "Branch created successfully",
      status: 201,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateBranch(request: Request, response: Response) {
  try {
    const id = String(request.params.id);
    const body = request.body;

    const result = await BranchUpdate(body, id);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateSeafeDelete(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid branch ID" });
    }

    const result = await BranchSafeDelete(id);

    if (!result) {
      return response.status(404).json({ message: "Branch not found" });
    }

    return response.status(200).json({
      data: result,
      message: "Branch was safety deleted",
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}
