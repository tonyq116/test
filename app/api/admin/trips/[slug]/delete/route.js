import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../../../lib/auth";
import { deleteTripJson } from "../../../../../../lib/trips";

export const runtime = "nodejs";

export async function POST(request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.redirect(new URL("/admin?msg=Unauthorized", request.url));
  }

  try {
    const deleted = deleteTripJson(params.slug);
    if (!deleted) {
      throw new Error("Trip not found.");
    }

    return NextResponse.redirect(new URL(`/admin?msg=Trip%20deleted%20(${encodeURIComponent(params.slug)})`, request.url));
  } catch (error) {
    const msg = encodeURIComponent(error.message || "Failed to delete trip");
    return NextResponse.redirect(new URL(`/admin?msg=${msg}`, request.url));
  }
}
