import ResultFn from "@/lib/pagination/cursorPagination";
import { Prisma, User } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserArgs from "@/lib/interface/user";
import { socket } from "@/lib/socket";

export async function GetAllUsers({
  first,
  after,
  date_start_time,
  date_end_time,
  role,
  active,
  filter: { orderBy, search, sortBy },
}: UserArgs) {
  const where: Prisma.UserWhereInput = {
    is_deleted: false,
    ...(active === "true"
      ? { is_active: true }
      : active === "false"
        ? { is_active: false }
        : {}),
    ...(search && {
      OR: [
        { email: { contains: search, mode: "insensitive" } },
        {
          Profile: {
            OR: [
              { first_name: { contains: search, mode: "insensitive" } },
              { last_name: { contains: search, mode: "insensitive" } },
            ],
          },
        },
      ],
    }),
    ...(role && {
      Role: {
        name: { contains: role, mode: "insensitive" },
      },
    }),
    ...(date_start_time &&
      date_end_time && {
        created_at: {
          gte: new Date(date_start_time),
          lte: new Date(date_end_time),
        },
      }),
  };

  const result = await prisma.user.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { user_id: after },
    }),
    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
    include: {
      Profile: true,
      Logs: { take: 5, orderBy: { created_at: "desc" } },
      Role: true,
      CustomerBookings: { take: 5, orderBy: { created_at: "desc" } },
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<User, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.user_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].user_id
        : "",
    },
    totalCount: await prisma.user.count({ where }),
  });
}

export async function GetUserById(id: string) {
  return await prisma.user.findFirst({
    where: { is_deleted: false, user_id: id },
    include: {
      Profile: true,
      Role: true,
      Logs: true,
      DeviceSessions: {
        skip: 0,
        take: 5,
        orderBy: {
          created_at: "desc",
        },
      },
    },
    omit: { password: true },
  });
}

export async function CreateUser(data: any) {
  const pass = await bcrypt.hash(data.password, 12);

  const result = await prisma.user.create({
    data: {
      email: data.email,
      password: pass,
      is_active: true,
      is_deleted: false,
      Role: {
        connect: { role_id: data.role_id },
      },
      Profile: {
        create: {
          first_name: data.first_name,
          last_name: data.last_name,
          gender: data.gender,
          phone: data.phone,
          Address: {
            create: {
              address_line1: data.address_line_1,
              address_line2: data.address_line_2,
              province: data.province,
              city: data.city,
              zip_code: data.zip_code,
            },
          },
        },
      },
    },
    select: {
      Profile: true,
      email: true,
      user_id: true,
      is_active: true,
      Role: true,
    },
  });

  socket().emit("user:created", result);

  return result;
}

export async function UserSafeDelete(id: string) {
  const user = await prisma.user.findFirst({
    where: { user_id: id },
  });

  if (!user) {
    return null;
  }

  const result = await prisma.user.update({
    data: { is_deleted: true },
    where: { user_id: id },
  });

  socket().emit("user:deleted", result);

  return result;
}

export async function UserActivation(token: string) {
  const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
    user_id?: string;
  } | null;

  if (!payload) {
    console.error("Invalid or malformed token");
    return;
  }

  return await prisma.user.update({
    where: { user_id: payload.user_id },
    data: { is_active: true },
  });
}

export async function UpdateActivation(id: string, data: any) {
  const result = await prisma.user.update({
    data: { is_active: data.status },
    where: { user_id: id },
  });

  socket().emit("user:activated", result);

  return result;
}

export async function UpdateUserPassword(id: string, data: string) {
  const pass = await bcrypt.hash(data, 12);
  const result = await prisma.user.update({
    where: {
      user_id: id,
    },
    data: {
      password: pass,
    },
  });

  await prisma.logs.create({
    data: {
      action: "Password Changed",
      description: `You changed your Profile display`,
      type: "warning",
      user: {
        connect: { user_id: result.user_id },
      },
    },
  });

  socket().emit("user:updatePassword", result, {
    user_id: id,
  });

  return result;
}
