import { Request, Response } from "express";
import {
  AuthForgotPassword,
  AuthLogin,
  AuthLogout,
  AuthRegister,
  AuthResetPassword,
} from "../services/auth.service";
import { AuthSchema } from "@/lib/validation/auth.valdation";
import { RegisterSchema } from "@/lib/validation/user.validation";
import UAPARSER from "ua-parser-js";

export async function Login(req: Request, res: Response) {
  try {
    const parsedData = AuthSchema.safeParse(req.body);

    if (!parsedData.success) {
      return res.status(400).json({
        message: parsedData.error.flatten().fieldErrors,
      });
    }

    const { email, password } = parsedData.data;

    const userAgent = req.headers["user-agent"] || "";
    const parser = new UAPARSER.UAParser(userAgent);
    const uaResult = parser.getResult();

    const deviceInfo = {
      ip_address:
        (req.headers["x-forwarded-for"] as string)?.split(",")[0] ||
        req.socket.remoteAddress ||
        "Unknown",
      device_type: uaResult.device.type || "Desktop",
      os: uaResult.os.name || "Unknown",
      browser: uaResult.browser.name || "Unknown",
      device_name: uaResult.device.model || "Unknown",
      user_agent: userAgent,
    };

    const result = await AuthLogin(email, password, deviceInfo);

    if ("message" in result) {
      return res.status(400).json({ message: result.message });
    }

    return res.status(200).json({ token: result.token, data: result.data });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function Register(req: Request, res: Response) {
  try {
    const body = req.body;

    const parsedData = RegisterSchema.safeParse(body);

    if (!parsedData.success) {
      return res
        .status(400)
        .json({ message: parsedData.error.flatten().fieldErrors });
    }

    const result = await AuthRegister(parsedData.data);

    return res.status(200).json({ data: result });
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function Logout(request: Request, response: Response) {
  try {
    const userId = request.params.id;
    const result = await AuthLogout(userId);

    return response
      .status(200)
      .json({ data: result, message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return response.status(500).json({ message: "Server error during logout" });
  }
}

export async function ForgotPassword(request: Request, response: Response) {
  try {
    const email = request.body;

    const result = AuthForgotPassword(email);

    return response.status(200).json({
      data: result,
      message: "Forgot password email successfully sent!",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return response.status(500).json({ message: "Server error during logout" });
  }
}

export async function ResetPassword(request: Request, response: Response) {
  try {
    const id = String(request.params.id);

    const body = request.body;

    const result = await AuthResetPassword(id, body);
    return response.status(200).json({
      data: result,
      message: "Reset password successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return response.status(500).json({ message: "Server error during logout" });
  }
}
