import "server-only";

import type { GalleryAlbum, GalleryImage, GalleryAlbumContent } from "../../../data/gallery";
// import { getAllGalleryAlbums } from "../../../data/gallery";

type ApiGalleryImage = {
  src?: string | null;
  alt?: string | null;
};

type ApiGalleryAlbumContent = {
  title?: string | null;
  description?: string | null;
  sector?: string | null;
  project?: string | null;
  governorate?: string | null;
};

type ApiGalleryAlbum = {
  id?: string | null;
  slug?: string | null;
  date?: string | null;
  cover?: ApiGalleryImage | null;
  images?: ApiGalleryImage[] | null;
  content?: {
    ar?: ApiGalleryAlbumContent | null;
    en?: ApiGalleryAlbumContent | null;
  } | null;
};

const FALLBACK_IMAGE = "/hero-bg.svg";

function abs(baseUrl: string, p?: string | null) {
  if (!p) return null;
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}${p.startsWith("/") ? "" : "/"}${p}`;
}

function toText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function slugify(input: string) {
  const normalized = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return normalized;
}

function buildSlug(
  raw: ApiGalleryAlbum,
  index: number,
  used: Set<string>
) {
  const candidates = [
    toText(raw.slug),
    toText(raw.id),
    toText(raw.content?.en?.title),
    toText(raw.content?.ar?.title),
    `album-${index + 1}`,
  ].filter(Boolean);

  let base = "";
  for (const candidate of candidates) {
    const slug = slugify(candidate);
    if (slug) {
      base = slug;
      break;
    }
  }

  if (!base) base = `album-${index + 1}`;

  let finalSlug = base;
  let counter = 2;
  while (used.has(finalSlug)) {
    finalSlug = `${base}-${counter}`;
    counter += 1;
  }
  used.add(finalSlug);
  return finalSlug;
}

function normalizeImage(
  image: ApiGalleryImage | null | undefined,
  baseUrl: string,
  fallbackAlt: string,
  fallbackSrc: string
): GalleryImage {
  const src = abs(baseUrl, image?.src) ?? fallbackSrc;
  const alt = toText(image?.alt) || fallbackAlt;
  return { src, alt };
}

function normalizeAlbum(
  raw: ApiGalleryAlbum,
  index: number,
  baseUrl: string,
  used: Set<string>
): GalleryAlbum {
  const slug = buildSlug(raw, index, used);
  const id = toText(raw.id) || slug || `album-${index + 1}`;
  const date = toText(raw.date);

  const contentEn: GalleryAlbumContent = {
    title: toText(raw.content?.en?.title) || toText(raw.content?.ar?.title) || "Gallery album",
    description: toText(raw.content?.en?.description) || toText(raw.content?.ar?.description),
    sector: toText(raw.content?.en?.sector) || toText(raw.content?.ar?.sector),
    project: toText(raw.content?.en?.project) || toText(raw.content?.ar?.project),
    governorate:
      toText(raw.content?.en?.governorate) || toText(raw.content?.ar?.governorate),
  };

  const contentAr: GalleryAlbumContent = {
    title: toText(raw.content?.ar?.title) || contentEn.title,
    description: toText(raw.content?.ar?.description) || contentEn.description,
    sector: toText(raw.content?.ar?.sector) || contentEn.sector,
    project: toText(raw.content?.ar?.project) || contentEn.project,
    governorate: toText(raw.content?.ar?.governorate) || contentEn.governorate,
  };

  const coverFallbackAlt = contentEn.title || "Gallery cover";
  const coverFallbackSrc = abs(baseUrl, raw.cover?.src) ?? FALLBACK_IMAGE;
  const cover = normalizeImage(raw.cover, baseUrl, coverFallbackAlt, coverFallbackSrc);

  const rawImages = Array.isArray(raw.images) ? raw.images : [];
  const images = rawImages.length
    ? rawImages.map((img, idx) =>
        normalizeImage(img, baseUrl, cover.alt || `Image ${idx + 1}`, cover.src)
      )
    : [cover];

  return {
    id,
    slug,
    date,
    cover,
    images,
    content: {
      en: contentEn,
      ar: contentAr,
    },
  };
}

export async function getGalleryAlbums(projectId?: string): Promise<GalleryAlbum[]> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) {
    return [];
  }

  let res: Response;
  try {
    const url = new URL(`${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_albums`);
    if (projectId) {
        url.searchParams.append("projectId", projectId);
    }
    
    res = await fetch(
      url.toString(),
      {
        headers: {
          Authorization: authToken,
          Accept: "application/json",
        },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getGalleryAlbums] fetch failed", error);
    return [];
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getGalleryAlbums] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return [];
  }

  const json = await res.json().catch(() => null);
  const rawAlbums = 
    json?.message?.message?.albums ?? 
    json?.message?.albums ?? 
    json?.albums ?? 
    [];

  if (!Array.isArray(rawAlbums)) {
    return [];
  }

  let filteredRawAlbums = rawAlbums;
  if (projectId) {
    filteredRawAlbums = rawAlbums.filter((album: any) => 
      album.projectId === projectId || album.project === projectId
    );
  }

  const usedSlugs = new Set<string>();
  return filteredRawAlbums.map((album, index) =>
    normalizeAlbum(album as ApiGalleryAlbum, index, baseUrl, usedSlugs)
  );
}

export async function getGalleryAlbumBySlug(
  slug: string
): Promise<GalleryAlbum | null> {
  const albums = await getGalleryAlbums();
  return (
    albums.find((album) => album.slug === slug || album.id === slug) ?? null
  );
}
