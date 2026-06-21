import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request) {
  const res = NextResponse.redirect(new URL("/admin?msg=Logged%20out", request.url));
  res.cookies.set("admin_session", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0
  });
  return res;
}
