import { NextResponse } from "next/server";
import { createSessionValue, getSessionCookieOptions, verifyAdminCredentials } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  const formData = await request.formData();
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.redirect(new URL("/admin?msg=Invalid%20credentials", request.url));
  }

  const sessionValue = createSessionValue(username);
  const res = NextResponse.redirect(new URL("/admin?msg=Signed%20in", request.url));
  const cookieOptions = getSessionCookieOptions();
  res.cookies.set(cookieOptions.name, sessionValue, cookieOptions);
  return res;
}
