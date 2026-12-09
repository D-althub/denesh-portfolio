import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("dss_vault_session");
  const isAuthenticated = sessionCookie?.value === "dss-authenticated-vault-session-2026";

  if (pathname.startsWith("/dss-admin/dashboard")) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/dss-admin", request.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (pathname === "/dss-admin" && isAuthenticated) {
    const dashboardUrl = new URL("/dss-admin/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dss-admin/:path*", "/dss-admin"],
};
