import Args from "@/lib/interface";
import ResultFn from "@/lib/pagination/cursorPagination";
import { Prisma, Permission } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function GetAllPermission({
  first,
  after,
  filter: { orderBy, search, sortBy },
}: Args) {
  const where: Prisma.PermissionWhereInput = {
    is_deleted: false,
    ...(search && {
      name: { contains: search, mode: "insensitive" },
    }),
  };

  const result = await prisma.permission.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { permission_id: after },
    }),
    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
    include: {
      role: true,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Permission, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.permission_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].permission_id
        : "",
    },
    totalCount: await prisma.permission.count({ where }),
  });
}

export async function GetPermissionById(id: string) {
  return await prisma.permission.findFirst({
    where: { permission_id: id },
  });
}

export async function GetPermissionByRoleId(slug: string) {
  return await prisma.role.findFirst({
    where: { slug },
    include: { Permission: true },
  });
}

export async function CreatePermission(data: any) {
  return await prisma.permission.create({
    data: {
      name: data.name,
    },
  });
}

export async function RolePermissionConnection(data: {
  permission: string[];
  role_id: string;
}) {
  return prisma.$transaction(async (tx) => {
    const dbPermission = await tx.permission.findMany({
      where: {
        name: { in: data.permission },
      },
      select: { permission_id: true },
    });

    if (dbPermission.length !== data.permission.length) {
      throw new Error("INVALID_PERMISSION");
    }

    const permissionIds = dbPermission.map((perm) => perm.permission_id);

    return tx.role.update({
      where: { role_id: data.role_id },
      data: {
        Permission: {
          set: permissionIds.map((permission_id) => ({ permission_id })),
        },
      },
      include: { Permission: true },
    });
  });
}
