import Args from "@/lib/interface";
import ResultFn from "@/lib/pagination/cursorPagination";
import { Category, Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import useSlugify from "@/lib/helpers/useSlugify";

export async function GetAllCategories({
  first,
  after,
  filter: { orderBy, search, sortBy },
}: Args) {
  const where: Prisma.CategoryWhereInput = {
    is_deleted: false,
    ...(search && {
      name: { contains: search, mode: "insensitive" },
    }),
  };

  const result = await prisma.category.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { category_id: after },
    }),
    orderBy: {
      [orderBy]: sortBy,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Category, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.category_id,
    })),

    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].category_id
        : "",
    },
    totalCount: await prisma.category.count({ where }),
  });
}

export async function GetCategoriesById(id: string) {
  return await prisma.category.findFirst({
    where: { is_deleted: false, slug: id },
  });
}

export async function CreateCategory(data: any) {
  return await prisma.category.create({
    data: { name: data.name, slug: useSlugify(data.name), image: data.image },
  });
}

export async function CategorySafeDelete(id: string) {
  const result = await prisma.category.findFirst({
    where: { category_id: id },
  });

  if (!result) {
    return null;
  }

  return await prisma.category.update({
    data: { is_deleted: false },
    where: { category_id: id },
  });
}
