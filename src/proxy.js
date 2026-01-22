import { NextResponse } from "next/server";
import { decrypt } from "@/lib/auth";

export async function proxy(req) {
  const session = req.cookies.get("session")?.value;
  const decoded = session ? await decrypt(session) : null;

  if (req.nextUrl.pathname.startsWith("/dashboard") && !decoded) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};