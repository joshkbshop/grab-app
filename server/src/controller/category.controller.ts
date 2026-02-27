import { Request, Response } from "express";

import {
  CategorySafeDelete,
  CreateCategory,
  GetAllCategories,
  GetCategoriesById,
} from "@/services/category.service";
import { CategorySchema } from "@/lib/validation/cateogry.validation";

export async function getAllCategory(request: Request, response: Response) {
  const start = Date.now();
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
    } = request.query;

    const result = await GetAllCategories({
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
      `[GetAllCategories] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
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

export async function getCategoryId(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await GetCategoriesById(id);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createaCategory(request: Request, response: Response) {
  try {
    const body = request.body;

    const parsedData = CategorySchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const reuslt = await CreateCategory(parsedData.data);

    return response.status(201).json({
      data: reuslt,
      message: "Category created successfully",
      status: 201,
    });
  } catch (error) {
    console.error(error);
    return response.status(200).json({ message: "Internal Server Error" });
  }
}

export async function updateSafeDelete(request: Request, response: Response) {
  try {
    const id = String(request.query.id);

    if (!id || typeof id !== "string") {
      return response
        .status(400)
        .json({ message: "Missing or invalid category ID" });
    }

    const result = await CategorySafeDelete(id);

    if (!result) {
      return response.status(400).json({ messag: "Category not found" });
    }
  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Internal Server Error" });
  }
}
