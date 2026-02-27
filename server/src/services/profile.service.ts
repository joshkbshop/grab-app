import { Request, Response } from "express";
import { prisma } from "@/lib/prisma";
import { ProfileSchema } from "@/lib/validation/profile.validation";
import { socket } from "@/lib/socket";

export async function GetProfileByUserId(id: string) {
  return await prisma.profile.findFirst({
    where: {
      user: { user_id: id },
    },
  });
}

export async function UpdateProfile(id: string, data: any) {
  const profile = await prisma.profile.update({
    where: { profile_id: id },
    data: {
      first_name: data.first_name,
      last_name: data.last_name,
    },
    include: {
      user: true,
    },
  });

  await prisma.logs.create({
    data: {
      action: "Profile Changed",
      description: `You changed your Profile display`,
      type: "warning",
      user: {
        connect: { user_id: profile.user.user_id },
      },
    },
  });

  socket().emit("profile:updateProfile", profile);

  return profile;
}

export async function UpdateProfileStatus(id: string, data: any) {
  const profile = await prisma.profile.update({
    where: {
      profile_id: id,
    },
    data: {
      status: data.status.includes("_")
        ? data.status.replaceAll("_", " ")
        : data.status,
    },
  });
await prisma.logs.create({
  data: {
    action: "Profile Changed",
    description: `You changed your Profile display`,
    type: "warning",
    user: {
      connect: { user_id: profile.user_id },
    },
  },
});
  socket().emit("profile:updatedStatus");

  return profile;
}

export async function UpdateProfileAvatar(id: string, data: any) {
  const profile = await prisma.profile.update({
    data: {
      Media: {
        create: {
          type: data.avatar_type,
          url: data.avatar_url,
        },
      },
    },
    where: {
      profile_id: id,
    },
  });

  socket().emit("profile:updatedAvatar", profile);

  return profile;
}
