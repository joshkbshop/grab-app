import {
  CreateServiceSchema,
  UdpateServiceSchema,
} from "@/lib/validation/service.validation";
import {
  GetAllServices,
  CreateService,
  GetServiceById,
  ServiceSafeDelete,
  ServiceUpdate,
} from "@/services/service.service";
import { Request, Response } from "express";

export async function getAllServices(request: Request, response: Response) {
  const start = Date.now();
  try {
    const {
      search = "",
      limit = "10",
      after = "",
      sortBy = "",
      orderBy = "",
      category = "",
    } = request.query;

    const result = await GetAllServices({
      first: parseInt(limit as string),
      after: after ? (after as string) : undefined,
      category: category as string,
      filter: {
        orderBy: orderBy as string,
        search: search as string,
        sortBy: sortBy as "asc" | "desc",
      },
    });

    const end = Date.now();
    console.log(
      `[GetAllServices] Query executed in ${((end - start) / 1000).toFixed(3)}s`,
    );
    return response.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    return response.status(500).json({ error: "Internal Server Error" });
  }
}

export async function getAllServiceById(request: Request, response: Response) {
  try {
    const id = String(request.params.id);
    const result = await GetServiceById(id);

    return response.status(200).json({
      sucess: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
  }
}

export async function createService(request: Request, response: Response) {
  try {
    const body = request.body;
    const parsedData = CreateServiceSchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const result = await CreateService(parsedData.data);

    return response.status(201).json({
      data: result,
      message: "Service created successfully",
      status: 400,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}

export async function updateService(request: Request, response: Response) {
  try {
    const body = request.body;

    const parsedData = UdpateServiceSchema.safeParse(body);

    if (!parsedData.success) {
      return response.status(400).json({
        message: parsedData.error.issues,
        status: 400,
      });
    }

    const result = await ServiceUpdate(parsedData.data);

    return response.status(201).json({
      data: result,
      message: "Service update successfully",
      status: 400,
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

    const result = await ServiceSafeDelete(id);

    return response.status(201).json({
      data: result,
      message: "Service updated successfully",
      status: 200,
    });
  } catch (error) {
    return response.status(500).json({
      message: "Internal Server Error",
      status: 500,
    });
  }
}
