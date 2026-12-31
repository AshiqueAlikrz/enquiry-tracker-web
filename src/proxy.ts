import { type NextRequest, NextResponse } from "next/server";
import { ROUTES, SESSION_COOKIE } from "@/lib/constants";

// A quick redirect for signed-out visitors. This is not the security check:
// the API verifies the token before returning any data.
export function proxy(request: NextRequest) {
  if (!request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }
}

export const config = { matcher: "/admin/:path*" };
