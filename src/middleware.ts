import NextAuth from "next-auth";
import { authEdgeConfig } from "@/lib/auth.edge.config";
import { NextResponse } from "next/server";

export default NextAuth(authEdgeConfig).auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;

  const adminPaths = ["/admin"];
  const sellerPaths = ["/seller"];
  const buyerPaths = ["/buyer"];

  if (buyerPaths.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (adminPaths.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  if (sellerPaths.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      if (pathname.startsWith("/seller/list")) {
        loginUrl.searchParams.set("role", "SELLER");
      }
      return NextResponse.redirect(loginUrl);
    }
    if (pathname.startsWith("/seller/list")) {
      return NextResponse.next();
    }
    if (role !== "SELLER" && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/seller/:path*", "/buyer/:path*"],
};
