import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../../lib/auth";
import { upsertTripJson, validateTripPayload } from "../../../../../lib/trips";

export const runtime = "nodejs";

async function extractPayload(formData) {
  const jsonFile = formData.get("jsonFile");
  if (jsonFile && typeof jsonFile === "object" && "text" in jsonFile) {
    const text = await jsonFile.text();
    if (text.trim()) return text;
  }

  const payload = String(formData.get("payload") || "");
  return payload;
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.redirect(new URL("/admin?msg=Unauthorized", request.url));
  }

  try {
    const formData = await request.formData();
    const rawPayload = await extractPayload(formData);
    if (!rawPayload.trim()) {
      throw new Error("No JSON content provided.");
    }

    const payload = JSON.parse(rawPayload);
    validateTripPayload(payload);
    upsertTripJson(payload);

    return NextResponse.redirect(new URL(`/admin?msg=Trip%20saved%20(${encodeURIComponent(payload.slug)})`, request.url));
  } catch (error) {
    const msg = encodeURIComponent(error.message || "Failed to save trip");
    return NextResponse.redirect(new URL(`/admin?msg=${msg}`, request.url));
  }
}
