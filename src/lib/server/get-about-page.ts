import "server-only";

export type PageMeta = {
  title: string | null;
  description: string | null;
  keywords: string[];
};

export type HeroSection = {
  title: string | null;
  breadcrumb_home: string | null;
  hero_image_url: string | null;
};

export type JourneySection = {
  title: string | null;
  description: string | null;
  image_1_url: string | null;
  image_1_alt: string | null;
  image_2_url: string | null;
  image_2_alt: string | null;
};

export type VisionMissionValuesSection = {
  vision: {
    title: string | null;
    description: string | null;
    icon: string | null;
  };
  mission: {
    title: string | null;
    description: string | null;
    icon: string | null;
  };
  values: {
    title: string | null;
    icon: string | null;
    values_list: string[];
  };
};

export type GoalsSection = {
  title: string | null;
  goals_list: string[];
};

export type AboutPageData = {
  page_meta: PageMeta;
  hero_section: HeroSection;
  journey_section: JourneySection;
  vision_mission_values_section: VisionMissionValuesSection;
  goals_section: GoalsSection;
};

export async function getAboutPageData(locale: "ar" | "en"): Promise<AboutPageData | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://admin.pcfyemen.org";
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  let res: Response;
  try {
    const headers: HeadersInit = { Accept: "application/json" };
    if (authToken) {
      headers.Authorization = authToken;
    }

    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_about_page_data`,
      {
        headers,
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getAboutPageData] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`[getAboutPageData] API ${res.status}: ${text || res.statusText}`);
    return null;
  }

  const json = await res.json().catch(() => null);
  const data: AboutPageData | null = json?.message?.about_page?.[locale] ?? null;

  return data;
}
