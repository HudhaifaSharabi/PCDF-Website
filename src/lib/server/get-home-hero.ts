import "server-only";

export type HeroSection =
  | "relief"
  | "community"
  | "media"
  | "immersive"
  | "humanity";

export type ApiHeroCopy = {
  locale: "ar" | "en";
  preheading: string;
  heading: string;
  description: string;
  trust_note?: string;

  primary_cta: string;
  primary_cta_href: string;

  secondary_cta?: string;
  secondary_cta_href?: string;

  highlights?: Array<{ title: string; description: string }>;
  features?: Array<{ title: string; description: string }>;
  key_moments?: Array<{ title: string; description: string }>;
};

export type ApiHeroMedia = {
  background_image?: string | null;
  background_video?: string | null;
  background_poster?: string | null;

  media_video_url?: string | null;
  media_video_poster?: string | null;
};

export type ApiHeroItem = {
  type: "stat" | "highlight" | "feature" | "moment";
  title: string;
  description?: string;
  value?: number;
  suffix?: string;
};

export type ApiHomeHero = {
  enabled: boolean;
  design_id: HeroSection;
  copy: ApiHeroCopy;
  media: ApiHeroMedia;
  items: ApiHeroItem[];
  modified?: string;
};

function abs(baseUrl: string, p?: string | null) {
  if (!p) return null;
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}${p.startsWith("/") ? "" : "/"}${p}`;
}

export async function getHomeHero(
  locale: "ar" | "en"
): Promise<ApiHomeHero | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL; // مثال: https://admin.pcfyemen.org
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return null;

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl}/api/method/simsaar_site.api.get_home_hero?locale=${encodeURIComponent(
        locale
      )}`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        // ✅ caching مثالي: ما يقتل الأداء وما يسبب فلاش
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getHomeHero] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`[getHomeHero] FRAPPE ${res.status}: ${text || res.statusText}`);
    return null;
  }

  const json = await res.json().catch(() => null);
  const data =
    json?.message?.message ??
    json?.message ??
    json?.data ??
    json ??
    null;
  if (!data) return null;

  // normalize media URLs -> absolute
  if (data.media) {
    data.media.background_image = abs(baseUrl, data.media.background_image);
    data.media.background_video = abs(baseUrl, data.media.background_video);
    data.media.background_poster = abs(baseUrl, data.media.background_poster);
    data.media.media_video_url = abs(baseUrl, data.media.media_video_url);
    data.media.media_video_poster = abs(baseUrl, data.media.media_video_poster);
  }

  return data as ApiHomeHero;
}
