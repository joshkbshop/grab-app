import Args from "@/lib/interface";
import ResultFn from "@/lib/pagination/cursorPagination";
import { Prisma, Role } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import useSlugify from "@/lib/helpers/useSlugify";

export async function GetAllRoles({
  first,
  after,
  filter: { orderBy, sortBy, search },
}: Args) {
  const where: Prisma.RoleWhereInput = {
    is_deleted: false,
    ...(search && {
      name: { contains: search, mode: "insensitive" },
    }),
  };

  const result = await prisma.role.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { role_id: after },
    }),
    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
    include: {
      Permission: true,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Role, string>({
    edges: slicedResult.map((result) => ({
      cursor: result.role_id,
      node: result,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].role_id
        : "",
    },
    totalCount: await prisma.role.count({ where }),
  });
}

export async function GetRoleById(slug: string) {
  return await prisma.role.findFirst({
    where: { slug: slug },
    include: {
      user: {
        select: {
          user_id: true,
          email: true,
          Profile: {
            select: { first_name: true, last_name: true },
          },
        },
      },
      Permission: true,
    },
  });
}

export async function CreateRole(data: any) {
  return await prisma.role.create({
    data: {
      name: data.name,
      slug: useSlugify(data.name),
      description: data.description,
    },
  });
}

export async function RoleSafeDelete(id: string) {
  const result = await prisma.role.findFirst({
    where: { role_id: id },
  });

  if (!result) {
    return null;
  }

  return await prisma.role.update({
    data: { is_deleted: true },
    where: { role_id: id },
  });
}

export async function RoleUpdate(id: string, data: any) {
  return await prisma.role.update({
    data: { name: data.name, description: data.description },
    where: { role_id: id },
  });
}
