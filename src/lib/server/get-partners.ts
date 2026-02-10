import "server-only";

import type { Locale } from "../../../data/content";

export type PartnerItem = {
  name: string;
  logo: string;
  website?: string;
};

export type PartnersContent = {
  heading: string;
  description: string;
  partners: PartnerItem[];
};

type ApiPartner = {
  name?: string | null;
  logo?: string | null;
  website?: string | null;
};

type ApiPartnersContent = {
  heading?: string | null;
  description?: string | null;
  partners?: ApiPartner[] | null;
};

function toText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function abs(baseUrl: string, p?: string | null) {
  if (!p) return "";
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}${p.startsWith("/") ? "" : "/"}${p}`;
}

function normalizePartners(raw: ApiPartnersContent, baseUrl: string): PartnersContent {
  return {
    heading: toText(raw.heading),
    description: toText(raw.description),
    partners: Array.isArray(raw.partners)
      ? raw.partners
          .map((partner) => ({
            name: toText(partner.name),
            logo: abs(baseUrl, partner.logo),
            website: toText(partner.website) || undefined,
          }))
          .filter((partner) => partner.name && partner.logo)
      : [],
  };
}

function fallbackPartners(locale: Locale): PartnersContent {
  return {
    heading: "",
    description: "",
    partners: [],
  };
}

export async function getPartnersContent(locale: Locale): Promise<PartnersContent> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return fallbackPartners(locale);

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_partners`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getPartnersContent] fetch failed", error);
    return fallbackPartners(locale);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getPartnersContent] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return fallbackPartners(locale);
  }

  const json = await res.json().catch(() => null);
  const raw: ApiPartnersContent | null =
    json?.message?.partners?.[locale] ??
    json?.partners?.[locale] ??
    null;

  if (!raw) return fallbackPartners(locale);

  const normalized = normalizePartners(raw, baseUrl);
  return normalized.partners.length ? normalized : fallbackPartners(locale);
}

export async function getPartnersContentOrNull(
  locale: Locale
): Promise<PartnersContent | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return null;

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_partners`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getPartnersContentOrNull] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getPartnersContentOrNull] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return null;
  }

  const json = await res.json().catch(() => null);
  const raw: ApiPartnersContent | null =
    json?.message?.partners?.[locale] ??
    json?.partners?.[locale] ??
    null;

  if (!raw) return null;

  const normalized = normalizePartners(raw, baseUrl);
  return normalized.partners.length ? normalized : null;
}

export async function getPartnersSeo(locale: Locale): Promise<{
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
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_partners`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getPartnersSeo] fetch failed", error);
    return { title: "", description: "" };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getPartnersSeo] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return { title: "", description: "" };
  }

  const json = await res.json().catch(() => null);
  const raw: ApiPartnersContent | null =
    json?.message?.partners?.[locale] ??
    json?.partners?.[locale] ??
    null;

  if (!raw) return { title: "", description: "" };

  return {
    title: toText(raw.heading),
    description: toText(raw.description),
  };
}
