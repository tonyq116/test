import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../../../lib/auth";
import { getRawTripBySlug } from "../../../../../../lib/trips";

export const runtime = "nodejs";

export async function GET(request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.redirect(new URL("/admin?msg=Unauthorized", request.url));
  }

  const trip = getRawTripBySlug(params.slug);
  if (!trip) {
    return NextResponse.redirect(new URL("/admin?msg=Trip%20not%20found", request.url));
  }

  return new NextResponse(JSON.stringify(trip, null, 2), {
    headers: {
      "Content-Disposition": `attachment; filename="${params.slug}.json"`,
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
