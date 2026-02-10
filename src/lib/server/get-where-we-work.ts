import "server-only";

import type { Locale } from "../../../data/content";
import type { GeoJsonGeometry, WhereWeWorkContent, WorkLocation } from "../../../data/where-we-work";
// import { whereWeWorkContent } from "../../../data/where-we-work";
import boundariesRaw from "../../../data/where-we-work-boundaries.json";

export type ApiWhereWeWorkLocation = {
  id?: string | null;
  name?: string | null;
  description?: string | null;
  coordinates?: { lat?: number | string | null; lng?: number | string | null } | null;
  sort_order?: number | string | null;
  color?: string | null;
};

type ApiWhereWeWorkContent = {
  eyebrow?: string | null;
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  locationsTitle?: string | null;
  locationsDescription?: string | null;
  locations?: ApiWhereWeWorkLocation[] | null;
};

function toText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

const boundaries = boundariesRaw as Record<string, GeoJsonGeometry>;

function normalizeLocation(
  raw: ApiWhereWeWorkLocation,
  fallback: WorkLocation,
  index: number
): WorkLocation {
  const lat = toNumber(raw.coordinates?.lat) ?? fallback.coordinates.lat;
  const lng = toNumber(raw.coordinates?.lng) ?? fallback.coordinates.lng;
  return {
    id: (toText(raw.id) || fallback.id) as WorkLocation["id"],
    name: toText(raw.name) || fallback.name,
    description: toText(raw.description) || fallback.description,
    coordinates: { lat, lng },
    boundary: fallback.boundary,
    color: toText(raw.color) || fallback.color,
  };
}

function normalizeContent(
  raw: ApiWhereWeWorkContent,
  locale: Locale
): WhereWeWorkContent {
  const rawLocations = Array.isArray(raw.locations) ? raw.locations : [];
  
  const locations = rawLocations.map((loc, idx) => {
    // Create a dummy fallback since we don't have local data
    const dummy: WorkLocation = {
        id: `loc-${idx}` as WorkLocation["id"],
        name: "",
        description: "",
        coordinates: { lat: 15.3694, lng: 44.191 }, // Default to Sana'a approx
        color: "#ffffff"
    };
    // Re-use normalizeLocation but with dummy fallback
    const normalized = normalizeLocation(loc, dummy, idx);
    return {
        ...normalized,
        boundary: normalized.boundary ?? boundaries[normalized.id],
    };
  });

  return {
    eyebrow: toText(raw.eyebrow),
    title: toText(raw.title),
    subtitle: toText(raw.subtitle),
    description: toText(raw.description),
    locationsTitle: toText(raw.locationsTitle),
    locationsDescription: toText(raw.locationsDescription),
    locations,
  };
}

export async function getWhereWeWorkContent(locale: Locale): Promise<WhereWeWorkContent> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken)   return {
    eyebrow: "",
    title: "",
    subtitle: "",
    description: "",
    locationsTitle: "",
    locationsDescription: "",
    locations: [],
  };

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_where_we_work`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getWhereWeWorkContent] fetch failed", error);
      return {
    eyebrow: "",
    title: "",
    subtitle: "",
    description: "",
    locationsTitle: "",
    locationsDescription: "",
    locations: [],
  };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getWhereWeWorkContent] FRAPPE ${res.status}: ${text || res.statusText}`
    );
      return {
    eyebrow: "",
    title: "",
    subtitle: "",
    description: "",
    locationsTitle: "",
    locationsDescription: "",
    locations: [],
  };
  }

  const json = await res.json().catch(() => null);
  const raw: ApiWhereWeWorkContent | null =
    json?.message?.message?.where_we_work?.[locale] ??
    json?.message?.where_we_work?.[locale] ??
    json?.where_we_work?.[locale] ??
    null;

  if (!raw)   return {
    eyebrow: "",
    title: "",
    subtitle: "",
    description: "",
    locationsTitle: "",
    locationsDescription: "",
    locations: [],
  };

  return normalizeContent(raw, locale);
}

export async function getWhereWeWorkSeo(locale: Locale): Promise<{
  title: string;
  description: string;
}> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) {
    return { title: "", description: "" };
  }

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_where_we_work`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getWhereWeWorkSeo] fetch failed", error);
    return { title: "", description: "" };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getWhereWeWorkSeo] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return { title: "", description: "" };
  }

  const json = await res.json().catch(() => null);
  const raw: ApiWhereWeWorkContent | null =
    json?.message?.message?.where_we_work?.[locale] ??
    json?.message?.where_we_work?.[locale] ??
    json?.where_we_work?.[locale] ??
    null;

  if (!raw) return { title: "", description: "" };

  return {
    title: toText(raw.title),
    description: toText(raw.subtitle),
  };
}

export async function getWhereWeWorkContentOrNull(
  locale: Locale
): Promise<WhereWeWorkContent | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return null;

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_where_we_work`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getWhereWeWorkContentOrNull] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getWhereWeWorkContentOrNull] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return null;
  }

  const json = await res.json().catch(() => null);
  const raw: ApiWhereWeWorkContent | null =
    json?.message?.message?.where_we_work?.[locale] ??
    json?.message?.where_we_work?.[locale] ??
    json?.where_we_work?.[locale] ??
    null;

  if (!raw) return null;

  return normalizeContent(raw, locale);
}
