import Args from "@/lib/interface";
import ResultFn from "@/lib/pagination/cursorPagination";
import { Prisma, Branch } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import useSlugify from "@/lib/helpers/useSlugify";
import { socket } from "@/lib/socket";

export async function GetAllBranch({
  first,
  after,
  filter: { orderBy, search, sortBy },
}: Args) {
  const where: Prisma.BranchWhereInput = {
    is_deleted: false,
    ...(search && {
      name: { contains: search, mode: "insensitive" },
    }),
  };

  const result = await prisma.branch.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { branch_id: after },
    }),
    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Branch, string>({
    edges: slicedResult.map((result) => ({
      cursor: result.branch_id,
      node: result,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].branch_id
        : "",
    },
    totalCount: await prisma.branch.count({ where }),
  });
}

export async function GetBranchById(id: string) {
  return await prisma.branch.findFirst({
    where: { is_deleted: false, branch_id: id },
  });
}

export async function CreatBranch(data: any) {
  const branch = await prisma.branch.create({
    data: {
      name: data.name,
      cellphone: data.cellphone,
      offer: data.offer,
      telephone: data.telephone,
      slug: useSlugify(data.name),
      location: data.location,
    },
  });

  socket().emit("branch:created", branch);
  return branch;
}

export async function BranchUpdate(data: any, id: string) {
  const branch = prisma.branch.update({
    where: { branch_id: id },
    data: data,
  });
  socket().emit("branch:updated", branch);
  return branch;
}

export async function BranchSafeDelete(id: string) {
  const result = await prisma.branch.findFirst({
    where: { branch_id: id },
  });

  if (!result) {
    return null;
  }

  const branch = prisma.branch.update({
    data: { is_deleted: true },
    where: { branch_id: id },
  });

  socket().emit("branch:deleted", {
    branch_id: id,
  });
  return branch;
}
