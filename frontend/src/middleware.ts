import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { APP_ROUTES } from "@/constants/routes";

const authRoutes = [
  APP_ROUTES.LOGIN,
  APP_ROUTES.SIGNUP,
  APP_ROUTES.FORGOT_PASSWORD,
  APP_ROUTES.RESET_PASSWORD,
  APP_ROUTES.VERIFY_OTP,
  APP_ROUTES.SELECT_ORGANIZATION,
];

const protectedRoutes = [APP_ROUTES.DASHBOARD];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession =
    request.cookies.has("ally_session") ||
    request.cookies.has("refresh_token");

  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );

  if (isProtected && !hasSession) {
    return NextResponse.redirect(new URL(APP_ROUTES.LOGIN, request.url));
  }

  if (isAuthRoute && hasSession && pathname === APP_ROUTES.LOGIN) {
    return NextResponse.redirect(new URL(APP_ROUTES.DASHBOARD, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
    "/verify-otp",
    "/select-organization",
  ],
};
