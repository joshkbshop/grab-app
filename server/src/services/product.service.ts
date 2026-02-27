import Args from "@/lib/interface";
import ResultFn from "@/lib/pagination/cursorPagination";
import { Prisma, Product } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import useSlugify from "@/lib/helpers/useSlugify";
import { socket } from "@/lib/socket";

export async function GetAllProducts({
  first,
  after,
  filter: { orderBy, search, sortBy },
}: Args) {
  const where: Prisma.ProductWhereInput = {
    is_deleted: false,
    ...(search && {
      name: { contains: search, mode: "insensitive" },
    }),
  };

  const result = await prisma.product.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { product_id: after },
    }),
    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
    include: {
      media: true,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Product, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.product_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].product_id
        : "",
    },
    totalCount: await prisma.product.count({ where }),
  });
}

export async function GetProductById(id: string) {
  return await prisma.product.findFirst({
    where: { is_deleted: false, product_id: id },
  });
}

export async function CreateProduct(data: any) {
  const product = await prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      slug: useSlugify(data.name),
      stock: data.stock,
      media: {
        createMany: {
          data: data.image.map((c: { url: string; type: string }) => ({
            url: c.url,
            type: c.type,
          })),
        },
      },
    },
  });

  socket().emit("product:created", product);

  return product;
}

export async function UpdateProductDetails(id: string, data: any) {
  const product = await prisma.product.update({
    where: {
      product_id: id,
    },
    data: {
      description: data.description,
      name: data.name,
      stock: data.stock,
      price: data.price,
      slug: useSlugify(data.name),

      ...(data.image?.length > 0 && {
        media: {
          createMany: {
            data: data.image.map((c: { url: string; type: string }) => ({
              url: c.url,
              type: c.type,
            })),
          },
        },
      }),
    },
  });

  socket().emit("product:updated", product);

  return product;
}

export async function ProductSafeDelete(id: string) {
  const result = await prisma.product.findFirst({
    where: { product_id: id },
  });

  if (!result) {
    return null;
  }

  const product = await prisma.product.update({
    data: { is_deleted: true },
    where: { product_id: id },
  });

  socket().emit("product:deleted", {
    product_id: id,
  });

  return product;
}
