import { Request, Response } from "express";
import {
  CreateProduct,
  GetAllProducts,
  GetProductById,
  ProductSafeDelete,
  UpdateProductDetails,
} from "@/services/product.service";
import { ProductSchema } from "@/lib/validation/product.validation";
import { getSignedUrlForKey } from "@/lib/helpers/useMulter";

export async function getAllProduct(request: Request, response: Response) {
  const start = Date.now();
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
    } = request.query;

    const result = await GetAllProducts({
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
      `[GetAllProducts] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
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

export async function getProductById(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await GetProductById(id);

    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return response.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createProduct(request: Request, response: Response) {
  try {
    const body = request.body;

    const parsedData = ProductSchema.safeParse(body);
    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const files = request.files as {
      image?: Express.MulterS3.File[];
    };

    const productImages = files?.image ?? [];

    if (!productImages.length) {
      return response.status(400).json({
        message: "Product image is required",
        status: 400,
      });
    }

    const signedImage = await Promise.all(
      productImages.map(async (file) => ({
        url: await getSignedUrlForKey(file.key),
        type: file.mimetype,
      })),
    );

    const dataToSave = {
      ...parsedData.data,
      image: signedImage,
    };

    const result = await CreateProduct(dataToSave);

    return response.status(201).json({
      data: result,
      message: "Product created successfully",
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

export async function updateProductDetails(
  request: Request,
  response: Response,
) {
  try {
    const id = String(request.params.id);

    const body = request.body;

    const parsedData = ProductSchema.safeParse(body);
    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const files = request.files as {
      image?: Express.MulterS3.File[];
    };

    const productImages = files?.image ?? [];

    const signedImage = await Promise.all(
      productImages.map(async (file) => ({
        url: await getSignedUrlForKey(file.key),
        type: file.mimetype,
      })),
    );

    const dataToSave = {
      ...parsedData.data,
      image: signedImage,
    };

    const result = await UpdateProductDetails(id, dataToSave);

    return response.status(201).json({
      data: result,
      message: "Product updated successfully",
      status: 201,
    });
  } catch (err) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateSafeDelete(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const result = await ProductSafeDelete(id);

    return response.status(201).json({
      data: result,
      message: "Product update successfully",
      status: 200,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}
