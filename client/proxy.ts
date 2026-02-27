import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const apiKey = process.env.X_API_KEY;
  const authToken = req.cookies.get("access_token")?.value;

  if (!authToken) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // Clone headers (do NOT mutate req.headers)
  const requestHeaders = new Headers(req.headers);

  if (apiKey) {
    requestHeaders.set("x-api-key", apiKey);
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
