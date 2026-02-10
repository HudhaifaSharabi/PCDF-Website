import "server-only";

import type { VideoItem } from "../../../data/video-gallery";
// import { getAllVideos } from "../../../data/video-gallery";

type ApiVideoContent = {
  ar?: string | null;
  en?: string | null;
};

type ApiVideo = {
  id?: string | null;
  youtube_id?: string | null;
  youtubeId?: string | null;
  youtube_url?: string | null;
  youtubeUrl?: string | null;
  title?: ApiVideoContent | string | null;
  description?: ApiVideoContent | string | null;
  date?: string | null;
};

function toText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // If it's already an ID (11 chars typical)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace("/", "");
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (url.hostname.includes("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const match = url.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[1];
    }
  } catch {
    // Not a URL; ignore.
  }

  return null;
}

function normalizeTextField(
  value: ApiVideoContent | string | null | undefined,
  locale: "ar" | "en"
) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return toText(value[locale]) || toText(value.en) || toText(value.ar);
}

function normalizeVideo(raw: ApiVideo, index: number): VideoItem | null {
  const youtubeId =
    extractYouTubeId(toText(raw.youtube_id)) ||
    extractYouTubeId(toText(raw.youtubeId)) ||
    extractYouTubeId(toText(raw.youtube_url)) ||
    extractYouTubeId(toText(raw.youtubeUrl));

  if (!youtubeId) return null;

  const titleEn = normalizeTextField(raw.title, "en") || `Video ${index + 1}`;
  const titleAr = normalizeTextField(raw.title, "ar") || titleEn;
  const descriptionEn = normalizeTextField(raw.description, "en");
  const descriptionAr = normalizeTextField(raw.description, "ar");

  return {
    id: toText(raw.id) || `video-${index + 1}`,
    youtubeId,
    title: {
      en: titleEn,
      ar: titleAr,
    },
    description:
      descriptionEn || descriptionAr
        ? {
            en: descriptionEn || descriptionAr,
            ar: descriptionAr || descriptionEn,
          }
        : undefined,
    date: toText(raw.date) || undefined,
  };
}

export async function getVideos(): Promise<VideoItem[]> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return [];

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_videos`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getVideos] fetch failed", error);
    return [];
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`[getVideos] FRAPPE ${res.status}: ${text || res.statusText}`);
    return [];
  }

  const json = await res.json().catch(() => null);
  const rawVideos =
    json?.message?.message?.videos ??
    json?.message?.videos ??
    json?.videos ??
    [];
  if (!Array.isArray(rawVideos)) return [];

  const normalized = rawVideos
    .map((video, index) => normalizeVideo(video as ApiVideo, index))
    .filter(Boolean) as VideoItem[];

  return normalized.length ? normalized : [];
}
