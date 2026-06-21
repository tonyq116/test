import fs from "node:fs";
import path from "node:path";
import { renderTripWithTemplate } from "./merge";

const ROOT_DIR = process.cwd();
const TRIPS_DIR = path.join(ROOT_DIR, "data", "trips");
const TEMPLATES_DIR = path.join(ROOT_DIR, "data", "templates");
const RENDERED_DIR = path.join(ROOT_DIR, "data", "trips-rendered");

function readJsonFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

function writeJsonFile(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

export function slugToFilePath(slug) {
  return path.join(TRIPS_DIR, `${slug}.json`);
}

export function slugToRenderedFilePath(slug) {
  return path.join(RENDERED_DIR, `${slug}.rendered.json`);
}

export function readTemplate(templateId) {
  const templatePath = path.join(TEMPLATES_DIR, `${templateId}.v1.json`);
  if (!fs.existsSync(templatePath)) return null;
  return readJsonFile(templatePath);
}

export function getAllTripsRaw() {
  if (!fs.existsSync(TRIPS_DIR)) return [];
  const files = fs.readdirSync(TRIPS_DIR).filter((file) => file.endsWith(".json"));
  return files.map((file) => readJsonFile(path.join(TRIPS_DIR, file)));
}

export function getAllTripsRendered() {
  return getAllTripsRaw()
    .map((trip) => {
      const template = readTemplate(trip.templateId || "expedition");
      return renderTripWithTemplate(template, trip);
    })
    .sort((a, b) => (a.title || "").localeCompare(b.title || ""));
}

export function getPublishedTrips() {
  return getAllTripsRendered().filter((trip) => trip.status === "published");
}

export function getTripBySlug(slug) {
  const filePath = slugToFilePath(slug);
  if (!fs.existsSync(filePath)) return null;
  const trip = readJsonFile(filePath);
  const template = readTemplate(trip.templateId || "expedition");
  return renderTripWithTemplate(template, trip);
}

export function getRawTripBySlug(slug) {
  const filePath = slugToFilePath(slug);
  if (!fs.existsSync(filePath)) return null;
  return readJsonFile(filePath);
}

export function upsertTripJson(tripJson) {
  if (!tripJson?.slug) {
    throw new Error("Trip JSON must include slug");
  }

  const templateId = tripJson.templateId || "expedition";
  if (!readTemplate(templateId)) {
    throw new Error(`Template not found: ${templateId}`);
  }

  const tripPath = slugToFilePath(tripJson.slug);
  writeJsonFile(tripPath, tripJson);

  const rendered = renderTripWithTemplate(readTemplate(templateId), tripJson);
  const renderedPath = slugToRenderedFilePath(tripJson.slug);
  writeJsonFile(renderedPath, rendered);
}

export function deleteTripJson(slug) {
  const tripPath = slugToFilePath(slug);
  const renderedPath = slugToRenderedFilePath(slug);
  let deleted = false;

  if (fs.existsSync(tripPath)) {
    fs.unlinkSync(tripPath);
    deleted = true;
  }

  if (fs.existsSync(renderedPath)) {
    fs.unlinkSync(renderedPath);
  }

  return deleted;
}

export function validateTripPayload(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Payload must be a JSON object.");
  }
  if (payload.type !== "trip") {
    throw new Error("Field 'type' must be 'trip'.");
  }
  if (!payload.slug || typeof payload.slug !== "string") {
    throw new Error("Field 'slug' is required.");
  }
  if (!payload.title || typeof payload.title !== "string") {
    throw new Error("Field 'title' is required.");
  }
  if (!Array.isArray(payload.itineraryDays)) {
    throw new Error("Field 'itineraryDays' must be an array.");
  }
}
