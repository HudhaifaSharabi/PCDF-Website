import "server-only";

export type HeroSlide = {
  id: string;
  image_url: string | null;
  button_link: string | null;
  title: string | null;
  subtitle: string | null;
  button_text: string | null;
};

export type AboutFeature = {
  id: string;
  title: string | null;
  description: string | null;
};

export type AboutSection = {
  title: string | null;
  description: string | null;
  image_url: string | null;
  button_text: string | null;
  button_link: string | null;
  features: AboutFeature[];
};

export type ProgramItem = {
  id: string;
  icon_or_image: string | null;
  image?: string | null;
  link: string | null;
  title: string | null;
  description: string | null;
};

export type ProgramsSection = {
  title: string | null;
  subtitle: string | null;
  programs: ProgramItem[];
};

export type NewsArticle = {
  id: string;
  date: string | null;
  image_url: string | null;
  slug: string | null;
  title: string | null;
  excerpt: string | null;
};

export type NewsSection = {
  title: string | null;
  button_text: string | null;
  button_link: string | null;
  articles: NewsArticle[];
};

export type ImpactStat = {
  id: string;
  value: number;
  icon: string | null;
  hover_image_url: string | null;
  label: string | null;
};

export type ImpactStatsSection = {
  title: string | null;
  default_background_desktop: string | null;
  default_background_mobile: string | null;
  stats: ImpactStat[];
};

export type VideoItem = {
  id: string;
  thumbnail_url: string | null;
  video_url: string | null;
  title: string | null;
};

export type VideosSection = {
  title: string | null;
  button_text: string | null;
  button_link: string | null;
  videos: VideoItem[];
};

export type SuccessBannerSection = {
  title: string | null;
  description: string | null;
  background_image: string | null;
  button_text: string | null;
  button_link: string | null;
};

export type PartnerItem = {
  id: string;
  name: string | null;
  logo_url: string | null;
  website_url: string | null;
};

export type PartnersSection = {
  title: string | null;
  description: string | null;
  partners: PartnerItem[];
};

export type PageMeta = {
  title: string | null;
  description: string | null;
  keywords: string[];
};

export type HomepageData = {
  page_meta: PageMeta;
  hero_slider: HeroSlide[];
  about_section: AboutSection;
  programs_section: ProgramsSection;
  news_section: NewsSection;
  impact_stats_section: ImpactStatsSection;
  videos_section: VideosSection;
  success_banner_section: SuccessBannerSection;
  partners_section: PartnersSection;
};

export async function getHomepageData(locale: "ar" | "en"): Promise<HomepageData | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://admin.pcfyemen.org";
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  let res: Response;
  try {
    const headers: HeadersInit = { Accept: "application/json" };
    if (authToken) {
      headers.Authorization = authToken;
    }

    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_homepage_data`,
      {
        headers,
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getHomepageData] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getHomepageData] API ${res.status}: ${text || res.statusText}`
    );
    return null;
  }

  const json = await res.json().catch(() => null);
  const data: HomepageData | null = json?.message?.homepage?.[locale] ?? null;

  return data;
}
