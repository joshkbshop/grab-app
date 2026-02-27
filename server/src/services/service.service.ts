import ResultFn from "@/lib/pagination/cursorPagination";
import Args from "@/lib/interface";
import { Prisma, Service } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import useSlugify from "@/lib/helpers/useSlugify";
import { socket } from "@/lib/socket";

export async function GetAllServices({
  first,
  after,
  category,
  filter: { orderBy, sortBy, search },
}: Args) {
  const where: Prisma.ServiceWhereInput = {
    is_deleted: false,
    ...(category && {
      category: {
        name: { contains: category, mode: "insensitive" },
      },
    }),
    ...(search && {
      name: { contains: search, mode: "insensitive" },
    }),
  };

  const result = await prisma.service.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { service_id: after },
    }),

    take: first + 1,
    orderBy: { [orderBy]: sortBy },
    include: {
      DurationPrice: true,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Service, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.service_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].service_id
        : "",
    },
    totalCount: await prisma.service.count({ where }),
  });
}

export async function GetServiceById(id: string) {
  return await prisma.service.findFirst({
    where: { is_deleted: false, service_id: id },
    include: {
      category: true,
      DurationPrice: true,
    },
  });
}

export async function CreateService(data: any) {
  const service = await prisma.service.create({
    data: {
      name: data.name,
      slug: useSlugify(data.name),
      description: data.description,
      category: {
        connect: { category_id: data.category_id },
      },
      DurationPrice: {
        create: data.duration_price.map(
          ({ price, duration }: { price: number; duration: number }) => {
            return { price, duration };
          },
        ),
      },
    },
    include: {
      DurationPrice: true,
      category: true,
    },
  });

  socket().emit("service:created", service);

  return service;
}

export async function ServiceUpdate(data: any) {
  const existing = data.duration_price.filter(
    (dp: any) => dp.duration_price_id,
  );
  const newRows = data.duration_price.filter(
    (dp: any) => !dp.duration_price_id,
  );

  const result = await prisma.service.update({
    where: { service_id: data.service_id },
    data: {
      name: data.name,
      description: data.description,
      DurationPrice: {
        deleteMany: existing.length
          ? {
              duration_price_id: {
                notIn: existing.map((dp: any) => dp.duration_price_id),
              },
            }
          : {},

        update: existing.map((dp: any) => ({
          where: { duration_price_id: dp.duration_price_id },
          data: { duration: dp.duration, price: dp.price },
        })),

        create: newRows.map((dp: any) => ({
          duration: dp.duration,
          price: dp.price,
        })),
      },
    },
  });

  socket().emit("service:updated", result);

  return result;
}
export async function ServiceSafeDelete(id: string) {
  const result = await prisma.service.findFirst({
    where: { service_id: id },
  });

  if (!result) return null;

  const service = await prisma.service.update({
    data: { is_deleted: true },
    where: { service_id: id },
  });

  socket().emit("service:deleted", {
    service_id: id,
  });

  return service;
}
