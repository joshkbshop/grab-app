import { ApplicationReceivedEmail } from "@/lib/email/applicationtSet";
import { ForgotPasswordEmail } from "@/lib/email/forgotPassword";
import { UserActivationEmail } from "@/lib/email/userActivation";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
const { sign } = jsonwebtoken;

interface AuthLoginResult {
  message?: string;
  token?: string;
  data?: any;
}

interface DeviceInfo {
  device_type: string;
  os: string;
  browser: string;
  device_name: string;
  ip_address: string;
  user_agent?: string | null;
}

export async function AuthLogin(
  email: string,
  password: string,
  deviceInfo: DeviceInfo,
): Promise<AuthLoginResult> {
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      user_id: true,
      is_active: true,
      email: true,
      password: true,
      is_deleted: true,
      Profile: {
        select: {
          profile_id: true,
          first_name: true,
          last_name: true,
          Media: {
            select: {
              media_id: true,
              url: true,
            },
          },
        },
      },
      Role: {
        select: {
          name: true,
          Permission: {
            select: {
              name: true,
            },
          },
        },
      },
      DeviceSessions: true,
    },
  });

  if (!user) return { message: "Email Address not found" };

  if (user.is_deleted) {
    return { message: "Please contact your administrator" };
  }

  if (!user.is_active) {
    return {
      message:
        "Please activate your account through the link sent to your email.",
    };
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return { message: "Password is incorrect" };

  const token = sign(
    { user_id: user.user_id, is_active: user.is_active, email: user.email },
    process.env.JWT_SECRET || "testing",
    { algorithm: "HS256", expiresIn: "7d" },
  );

  await prisma.deviceSession.create({
    data: {
      user_id: user.user_id,
      ip_address: deviceInfo.ip_address,
      device_type: deviceInfo.device_type,
      os: deviceInfo.os,
      browser: deviceInfo.browser,
      device_name: deviceInfo.device_name,
      is_active: true,
      last_seen: new Date(),
      user_agent: deviceInfo.user_agent || "",
    },
  });

  await prisma.logs.create({
    data: {
      action: "Login",
      description: `Sign in from in ${deviceInfo.device_type}`,
      type: "success",
      user: { connect: { user_id: user.user_id } },
    },
  });

  return { token, data: user };
}

export async function AuthRegister(data: any) {
  const pass = await bcrypt.hash(data.password, 12);

  const result = await prisma.user.create({
    data: {
      email: data.email,
      password: pass,
      Role: { connect: { role_id: data.role_id } },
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
              city: data.city,
              province: data.province,
              zip_code: data.zip_code,
            },
          },
        },
      },
    },
    include: {
      Profile: true,
      DeviceSessions: true,
    },
  });

  const token = sign(
    {
      user_id: result.user_id,
      is_active: result.is_active,
      email: result.email,
    },
    process.env.JWT_SECRET || "testing",
    {
      algorithm: "HS512",
    },
  );

  UserActivationEmail({
    name: `${result.Profile?.first_name} ${result.Profile?.last_name}`,
    to: result.email,
    token,
  });

  return result;
}

export async function AuthLogout(data: any) {
  const deviceSessions = await prisma.deviceSession.findMany({
    where: {
      is_active: true,
      user: {
        user_id: data.userId,
      },
    },
  });
  return await prisma.deviceSession.updateMany({
    where: {
      device_session_id: {
        in: deviceSessions.map(({ device_session_id }) => device_session_id),
      },
      user: {
        user_id: data.userId,
      },
    },
    data: {
      is_active: false,
    },
  });
}

export async function AuthForgotPassword(data: any) {
  const result = await prisma.user.findUnique({
    where: { email: data.email },
    include: {
      Profile: true,
    },
  });

  if (!result) {
    return { message: "Email Address does not exist." };
  }

  const token = sign(
    {
      user_id: result.user_id,
      is_active: result.is_active,
      email: result.email,
    },
    process.env.JWT_SECRET || "testing",
    {
      algorithm: "HS512",
      expiresIn: "15m",
    },
  );

  ForgotPasswordEmail({
    name: `${result?.Profile?.first_name} ${result?.Profile?.last_name}`,
    to: `${result?.email}`,
    token,
  });

  return result;
}

export async function AuthResetPassword(id: string, data: any) {
  if (data.password !== data.retype) {
    return { message: "Password is not matched. Please try again" };
  }

  const pass = await bcrypt.hash(data.password, 12);

  return await prisma.user.update({
    where: {
      user_id: id,
    },
    data: {
      password: pass,
    },
  });
}
