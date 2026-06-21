function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function deepMerge(base, override) {
  if (!isObject(base) || !isObject(override)) {
    return deepClone(override);
  }

  const merged = deepClone(base);
  for (const [key, value] of Object.entries(override)) {
    if (isObject(value) && isObject(merged[key])) {
      merged[key] = deepMerge(merged[key], value);
    } else {
      merged[key] = deepClone(value);
    }
  }
  return merged;
}

function mergeModeArray(baseItems = [], overrideConfig) {
  if (!overrideConfig) return deepClone(baseItems);
  if (Array.isArray(overrideConfig)) return deepClone(overrideConfig);

  const mode = overrideConfig.mode || "append";
  const items = overrideConfig.items || [];
  if (mode === "replace") return deepClone(items);
  return [...deepClone(baseItems), ...deepClone(items)];
}

const MODE_ARRAY_FIELDS = [
  "quickNotes",
  "thingsToCarry",
  "dos",
  "donts",
  "terms",
  "inclusions",
  "exclusions"
];

export function renderTripWithTemplate(template, trip) {
  const defaults = template?.defaults || {};
  const tripCopy = deepClone(trip);
  const rendered = deepMerge(defaults, tripCopy);

  for (const field of MODE_ARRAY_FIELDS) {
    rendered[field] = mergeModeArray(defaults[field] || [], trip[field]);
  }

  rendered.type = "trip.rendered";
  return rendered;
}
