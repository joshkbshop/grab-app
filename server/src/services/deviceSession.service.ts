import { DeviceSession, Prisma } from "@/lib/generated/prisma/client";
import { DeviceSessionArgs } from "@/lib/interface/deviceSession";
import ResultFn from "@/lib/pagination/cursorPagination";
import { prisma } from "@/lib/prisma";

export const GetAllDeviceSessionsByUserId = async ({
  first,
  after,
  user_id,
  filter: { orderBy, search, sortBy },
}: DeviceSessionArgs) => {
  const where: Prisma.DeviceSessionWhereInput = {
    user: {
      user_id,
    },
  };

  const result = await prisma.deviceSession.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { device_session_id: after },
    }),
    orderBy: {
      [orderBy]: sortBy,
    },
  });
  const hasNextPage = result.length > first;
  const slicedResut = result.slice(0, first);

  return ResultFn<DeviceSession, string>({
    edges: slicedResut.map((result) => ({
      node: result,
      cursor: result.device_session_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResut.length
        ? slicedResut[slicedResut.length - 1].device_session_id
        : "",
    },
    totalCount: await prisma.deviceSession.count({ where }),
  });
};
