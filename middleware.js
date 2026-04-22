import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  //  Skip static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.match(/\.(png|jpg|jpeg|svg|webp|gif)$/)
  ) {
    return NextResponse.next();
  }

  //  Public routes
  const publicRoutes = ["/", "/sign-in", "/sign-up", "/forgot-password"];
  const isPublic = publicRoutes.includes(pathname);

  //  If NOT logged in & trying to access protected route → go to HOME (/)
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  //  If logged in & trying to access auth pages → go to /welcome
  if (token && ["/sign-in", "/sign-up"].includes(pathname)) {
    return NextResponse.redirect(new URL("/welcome", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};