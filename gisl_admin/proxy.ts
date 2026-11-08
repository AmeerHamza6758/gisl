import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_REFRESH_TOKEN_COOKIE, ADMIN_TOKEN_COOKIE } from "@/lib/utils/cookies";

export function proxy(request: NextRequest) {
  const hasSession =
    request.cookies.has(ADMIN_TOKEN_COOKIE) || request.cookies.has(ADMIN_REFRESH_TOKEN_COOKIE);

  if (!hasSession) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!login|_next/static|_next/image|icons/|favicon|icon\\.svg|Logo\\.svg|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)"],
};
