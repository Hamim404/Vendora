import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  const sessionToken =
    request.cookies.get("__Secure-better-auth.session_token")?.value ||
    request.cookies.get("better-auth.session_token")?.value;

  const status = request.cookies.get("vendora_status")?.value || "active";

  if (sessionToken && status === "blocked") {
    return NextResponse.redirect(
      new URL("/auth/login?error=blocked", request.url),
    );
  }

  if (
    !sessionToken &&
    (pathname.startsWith("/account") ||
      pathname.startsWith("/vendor") ||
      pathname.startsWith("/admin"))
  ) {
    return NextResponse.redirect(
      new URL(`/auth/login?next=${pathname}`, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/vendor/:path*", "/admin/:path*"],
};
