import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/app/lib/auth";

export async function middleware(request: NextRequest) {
  const password = process.env.DASHBOARD_PASSWORD;

  // No password configured means no access. Fail closed, never open.
  if (password) {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    if (await verifySessionToken(password, token)) {
      return NextResponse.next();
    }
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.search = "";
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*"],
};
