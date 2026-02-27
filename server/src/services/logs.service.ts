import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export const GetAllUserLogsById = async (data: any) => {
  let where: Prisma.LogsWhereInput = {
    user_id: data.user,
    ...(data.type && {
      type: data.type,
    }),
  };
  return await prisma.logs.findMany({
    where,
    orderBy: {
      created_at: "desc",
    },
  });
};
