export type NavbarChild = {
  id?: string;
  label?: string;
  href?: string;
  targetBlank?: number;
};

export type NavbarItem = {
  id?: string;
  label?: string;
  mode?: "link" | "dropdown";
  href?: string;
  targetBlank?: number;
  children?: NavbarChild[];
};

export async function fetchNavbar(locale: "ar" | "en"): Promise<NavbarItem[]> {
  try {
    const response = await fetch(`/api/simsaar/navbar?locale=${locale}`);

    if (!response.ok) {
      return [];
    }

    const json = (await response.json()) as {
      message?: { items?: NavbarItem[] };
    };

    return Array.isArray(json?.message?.items) ? json.message.items : [];
  } catch {
    return [];
  }
}

export type HomeHeroItem = {
  title?: string;
  description?: string;
  value?: number;
  suffix?: string;
  icon?: string;
};

export type HomeHeroPayload = {
  enabled: 0 | 1;
  design_id: "relief" | "community" | "media" | "immersive" | "humanity" | null;
  copy: {
    locale: "ar" | "en";
    preheading: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    trustNote: string;
  };
  media: {
    backgroundImage?: string;
    backgroundVideo?: string;
    backgroundPoster?: string;
    mediaVideoUrl?: string;
    mediaVideoPoster?: string;
  };
  items: HomeHeroItem[];
};

export async function fetchHomeHero(
  locale: "ar" | "en"
): Promise<HomeHeroPayload | null> {
  try {
    const response = await fetch(`/api/simsaar/home-hero?locale=${locale}`);
    if (!response.ok) return null;

    // Frappe غالباً يرجع { message: ... }
    const json = (await response.json()) as { message?: HomeHeroPayload };
    return json?.message ?? null;
  } catch {
    return null;
  }
}
