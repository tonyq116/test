import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../../../lib/auth";
import { getRawTripBySlug, upsertTripJson, validateTripPayload } from "../../../../../../lib/trips";

export const runtime = "nodejs";

export async function POST(request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.redirect(new URL("/admin?msg=Unauthorized", request.url));
  }

  try {
    if (!getRawTripBySlug(params.slug)) {
      throw new Error("Trip not found.");
    }

    const formData = await request.formData();
    const jsonFile = formData.get("jsonFile");
    if (!jsonFile || typeof jsonFile !== "object" || !("text" in jsonFile)) {
      throw new Error("Replacement JSON file is required.");
    }

    const rawPayload = await jsonFile.text();
    if (!rawPayload.trim()) {
      throw new Error("Replacement JSON file is empty.");
    }

    const payload = JSON.parse(rawPayload);
    validateTripPayload(payload);

    if (payload.slug !== params.slug) {
      throw new Error(`Replacement slug must match existing trip: ${params.slug}`);
    }

    upsertTripJson(payload);
    return NextResponse.redirect(new URL(`/admin?msg=Trip%20replaced%20(${encodeURIComponent(params.slug)})`, request.url));
  } catch (error) {
    const msg = encodeURIComponent(error.message || "Failed to replace trip");
    return NextResponse.redirect(new URL(`/admin?msg=${msg}`, request.url));
  }
}
