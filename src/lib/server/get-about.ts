import "server-only";

// import { aboutPageContent } from "../../../data/about";

export type AboutImage = { src: string; alt: string };
export type AboutIcon = { src: string; alt: string };

export type AboutIdentityItem = {
  title: string;
  description: string;
  icon?: AboutIcon;
};

export type AboutVisionMission = {
  title: string;
  subtitle: string;
  text: string;
  icon?: AboutIcon;
};

export type AboutIdentityAbout = {
  title: string;
  description: string;
  bodyHtml: string;
  images: AboutImage[];
};

export type AboutIdentity = {
  about: AboutIdentityAbout;
  vision: AboutVisionMission;
  mission: AboutVisionMission;
  values: AboutIdentityItem[];
  goals: AboutIdentityItem[];
};

export type AboutContent = {
  title: string;
  subtitle: string;
  cover?: AboutImage;
  identity: AboutIdentity;
};

type ApiImage = {
  src?: string | null;
  alt?: string | null;
  sort_order?: number | string | null;
};

type ApiIcon = ApiImage;

type ApiIdentityAbout = {
  title?: string | null;
  description?: string | null;
  bodyHtml?: string | null;
  images?: ApiImage[] | null;
};

type ApiIdentityItem = {
  title?: string | null;
  description?: string | null;
  icon?: ApiIcon | null;
};

type ApiVisionMission = {
  title?: string | null;
  subtitle?: string | null;
  text?: string | null;
  icon?: ApiIcon | null;
};

type ApiIdentity = {
  about?: ApiIdentityAbout | null;
  vision?: ApiVisionMission | null;
  mission?: ApiVisionMission | null;
  values?: ApiIdentityItem[] | null;
  goals?: ApiIdentityItem[] | null;
};

type ApiAbout = {
  title?: string | null;
  subtitle?: string | null;
  cover?: ApiImage | null;
  identity?: ApiIdentity | null;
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

function abs(baseUrl: string, p?: string | null) {
  if (!p) return "";
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}\/` + p.replace(/^\//, "");
}

function normalizeImage(
  image: ApiImage | null | undefined,
  baseUrl: string,
  fallbackAlt: string,
  fallbackSrc: string
): AboutImage {
  const src = abs(baseUrl, image?.src) || fallbackSrc;
  const alt = toText(image?.alt) || fallbackAlt;
  return { src, alt };
}

function normalizeIcon(
  icon: ApiIcon | null | undefined,
  baseUrl: string
): AboutIcon | undefined {
  const src = abs(baseUrl, icon?.src);
  if (!src) return undefined;
  return { src, alt: toText(icon?.alt) };
}

function normalizeIdentityItem(
  item: ApiIdentityItem | null | undefined,
  baseUrl: string
): AboutIdentityItem {
  return {
    title: toText(item?.title),
    description: toText(item?.description),
    icon: normalizeIcon(item?.icon, baseUrl),
  };
}

function normalizeVisionMission(
  block: ApiVisionMission | null | undefined,
  fallbackTitle: string,
  baseUrl: string
): AboutVisionMission {
  return {
    title: toText(block?.title) || fallbackTitle,
    subtitle: toText(block?.subtitle),
    text: toText(block?.text),
    icon: normalizeIcon(block?.icon, baseUrl),
  };
}

function normalizeAboutContent(
  raw: ApiAbout,
  locale: "ar" | "en",
  baseUrl: string
): AboutContent {
  const title = toText(raw.title) || (locale === "ar" ? "عن المؤسسة" : "About Us");
  const subtitle = toText(raw.subtitle);

  const coverFallback: AboutImage = { src: "/hero-bg.svg", alt: "" };
  const cover = raw.cover
    ? normalizeImage(raw.cover, baseUrl, title, coverFallback.src)
    : undefined;

  const identity = raw.identity ?? {};
  const about = identity.about ?? {};

  const rawImages = Array.isArray(about.images) ? about.images : [];
  const orderedImages = rawImages
    .map((img, idx) => ({
      img,
      idx,
      order: toNumber(img?.sort_order),
    }))
    .sort((a, b) => {
      if (a.order === null && b.order === null) return a.idx - b.idx;
      if (a.order === null) return 1;
      if (b.order === null) return -1;
      return a.order - b.order;
    })
    .map((entry) => entry.img);

  const aboutImages = orderedImages.length
    ? orderedImages.map((img, idx) =>
        normalizeImage(
          img,
          baseUrl,
          title || `Image ${idx + 1}`,
          cover?.src || coverFallback.src
        )
      )
    : cover
      ? [cover]
      : [coverFallback];

  const identityAbout: AboutIdentityAbout = {
    title: toText(about.title) || (locale === "ar" ? "نبذة عن المؤسسة" : "About the institution"),
    description: toText(about.description),
    bodyHtml: toText(about.bodyHtml),
    images: aboutImages,
  };

  const values = Array.isArray(identity.values)
    ? identity.values.map((item) => normalizeIdentityItem(item, baseUrl))
    : [];
  const goals = Array.isArray(identity.goals)
    ? identity.goals.map((item) => normalizeIdentityItem(item, baseUrl))
    : [];

  return {
    title,
    subtitle,
    cover,
    identity: {
      about: identityAbout,
      vision: normalizeVisionMission(
        identity.vision,
        locale === "ar" ? "رؤيتنا" : "Vision",
        baseUrl
      ),
      mission: normalizeVisionMission(
        identity.mission,
        locale === "ar" ? "رسالتنا" : "Mission",
        baseUrl
      ),
      values,
      goals,
    },
  };
}

function fallbackFromStatic(locale: "ar" | "en"): AboutContent {
  return {
    title: "",
    subtitle: "",
    identity: {
      about: {
        title: "",
        description: "",
        bodyHtml: "",
        images: [],
      },
      vision: {
        title: "",
        subtitle: "",
        text: "",
      },
      mission: {
        title: "",
        subtitle: "",
        text: "",
      },
      values: [],
      goals: [],
    },
  };
}

export async function getAboutContent(locale: "ar" | "en"): Promise<AboutContent> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;
  if (!baseUrl || !authToken) return fallbackFromStatic(locale);

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_about`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getAboutContent] fetch failed", error);
    return fallbackFromStatic(locale);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getAboutContent] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return fallbackFromStatic(locale);
  }

  const json = await res.json().catch(() => null);
  const rawAbout: ApiAbout | null =
    json?.message?.message?.about?.[locale] ??
    json?.message?.about?.[locale] ??
    json?.about?.[locale] ??
    null;

  if (!rawAbout) return fallbackFromStatic(locale);

  return normalizeAboutContent(rawAbout, locale, baseUrl);
}

export async function getAboutContentOrNull(
  locale: "ar" | "en"
): Promise<AboutContent | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return null;

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_about`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getAboutContentOrNull] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getAboutContentOrNull] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return null;
  }

  const json = await res.json().catch(() => null);
  const rawAbout: ApiAbout | null =
    json?.message?.message?.about?.[locale] ??
    json?.message?.about?.[locale] ??
    json?.about?.[locale] ??
    null;

  if (!rawAbout) return null;

  return normalizeAboutContent(rawAbout, locale, baseUrl);
}

export async function getAboutSeo(locale: "ar" | "en"): Promise<{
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
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_about`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getAboutSeo] fetch failed", error);
    return { title: "", description: "" };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getAboutSeo] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return { title: "", description: "" };
  }

  const json = await res.json().catch(() => null);
  const rawAbout: ApiAbout | null =
    json?.message?.message?.about?.[locale] ??
    json?.message?.about?.[locale] ??
    json?.about?.[locale] ??
    null;

  if (!rawAbout) return { title: "", description: "" };

  return {
    title: toText(rawAbout.title),
    description: toText(rawAbout.subtitle),
  };
}
