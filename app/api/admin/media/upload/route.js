import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../../lib/auth";

export const runtime = "nodejs";

function safeSlug(input) {
  return String(input || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function sanitizeFilename(name) {
  return String(name || "file")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.redirect(new URL("/admin?msg=Unauthorized", request.url));
  }

  try {
    const formData = await request.formData();
    const slug = safeSlug(formData.get("slug"));
    if (!slug) throw new Error("Trip slug is required.");

    const entries = formData.getAll("files");
    const files = entries.filter((item) => item && typeof item === "object" && "arrayBuffer" in item);
    if (!files.length) throw new Error("At least one file is required.");

    const targetDir = path.join(process.cwd(), "public", "media", "trips", slug);
    fs.mkdirSync(targetDir, { recursive: true });

    let uploaded = 0;
    for (const file of files) {
      const filename = sanitizeFilename(file.name);
      const bytes = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(path.join(targetDir, filename), bytes);
      uploaded += 1;
    }

    return NextResponse.redirect(new URL(`/admin?msg=Uploaded%20${uploaded}%20file(s)%20to%20${slug}`, request.url));
  } catch (error) {
    const msg = encodeURIComponent(error.message || "Upload failed");
    return NextResponse.redirect(new URL(`/admin?msg=${msg}`, request.url));
  }
}
