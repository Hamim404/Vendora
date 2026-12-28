import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  const sessionToken =
    request.cookies.get("better-auth.session_token")?.value ||
    request.cookies.get("__Secure-better-auth.session_token")?.value;

  const rawRoles = request.cookies.get("vendora_roles")?.value || "";
  const status = request.cookies.get("vendora_status")?.value || "active";
  const roles = rawRoles ? rawRoles.split(",") : [];
  const isLoggedIn = Boolean(sessionToken) && roles.length > 0;

  // Block suspended/blocked users immediately
  if (isLoggedIn && status === "blocked") {
    return NextResponse.redirect(
      new URL("/auth/login?error=blocked", request.url),
    );
  }

  if (pathname.startsWith("/account") && !isLoggedIn) {
    return NextResponse.redirect(
      new URL(`/auth/login?next=${pathname}`, request.url),
    );
  }

  if (pathname.startsWith("/vendor")) {
    if (!isLoggedIn) {
      return NextResponse.redirect(
        new URL(`/auth/login?next=${pathname}`, request.url),
      );
    }
    if (!roles.includes("vendor") || status === "suspended") {
      return NextResponse.redirect(
        new URL("/account/become-seller", request.url),
      );
    }
  }

  if (pathname.startsWith("/admin")) {
    if (!isLoggedIn || !roles.includes("admin")) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/vendor/:path*", "/admin/:path*"],
};
