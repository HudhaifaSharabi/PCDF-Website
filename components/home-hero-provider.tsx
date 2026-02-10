"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useLanguage } from "./language-provider";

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

type HomeHeroContextValue = {
  heroData: ApiHomeHero | null;
  isLoading: boolean;
  error: string | null;
  activeSection: HeroSection | null;
  setActiveSection: (section: HeroSection) => void;
  refetch: () => Promise<void>;
};

const HomeHeroContext = createContext<HomeHeroContextValue | undefined>(
  undefined
);

function unwrapApiPayload(json: any): ApiHomeHero | null {
  if (!json) return null;
  if (json?.message?.enabled !== undefined) return json.message as ApiHomeHero;
  if (json?.data?.enabled !== undefined) return json.data as ApiHomeHero;
  if (json?.enabled !== undefined) return json as ApiHomeHero;
  if (json?.message?.message?.enabled !== undefined)
    return json.message.message as ApiHomeHero;
  return null;
}

async function fetchHomeHero(locale: "ar" | "en"): Promise<ApiHomeHero> {
  // ✅ هذا endpoint فقط للـ client refetch (وقت تغيير اللغة داخل نفس الصفحة)
  const res = await fetch(`/api/simsaar/home-hero?locale=${locale}`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const msg =
      json?.error || json?.message || `Home hero API failed (${res.status})`;
    throw new Error(msg);
  }

  const data = unwrapApiPayload(json);
  if (!data) throw new Error("Invalid hero payload shape");
  return data;
}

function assertHeroShape(data: ApiHomeHero) {
  if (!data) throw new Error("Home hero payload is empty");
  if (data.enabled !== true) throw new Error("Home hero is disabled");
  if (!data.design_id) throw new Error("design_id is missing");
  if (
    !data.copy?.heading ||
    !data.copy?.description ||
    !data.copy?.primary_cta ||
    !data.copy?.primary_cta_href
  ) {
    throw new Error("copy is incomplete");
  }
  if (!data.media) throw new Error("media is missing");
  if (!Array.isArray(data.items)) throw new Error("items must be an array");
}

export function HomeHeroProvider({
  children,
  initialData,
}: {
  children: React.ReactNode;
  initialData: ApiHomeHero | null;
}) {
  const { language } = useLanguage();
  const locale = (language === "en" ? "en" : "ar") as "ar" | "en";

  // ✅ SSR data: تظهر فورًا بدون انتظار
  const [heroData, setHeroData] = useState<ApiHomeHero | null>(initialData);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [error, setError] = useState<string | null>(null);

  // Allow manual override of active section (for navbar navigation)
  const [activeSection, setActiveSection] = useState<HeroSection | null>(
    initialData?.design_id ?? null
  );

  // Sync activeSection when heroData changes
  useEffect(() => {
    if (heroData?.design_id) {
      setActiveSection(heroData.design_id);
    }
  }, [heroData]);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchHomeHero(locale);
      assertHeroShape(data);
      setHeroData(data);
    } catch (e: any) {
      setError(e?.message || "Failed to load home hero");
      // لا نصفر heroData هنا حتى ما يصير فلاش
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ لو اللغة تتغير داخل نفس الصفحة (toggle) نعمل refetch
  useEffect(() => {
    // لو SSR أعطانا نفس اللغة الحالية ما يحتاج
    if (heroData?.copy?.locale === locale) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const value = useMemo<HomeHeroContextValue>(() => {
    return {
      heroData,
      isLoading,
      error,
      activeSection,
      setActiveSection,
      refetch: load,
    };
  }, [heroData, isLoading, error, activeSection]);

  return (
    <HomeHeroContext.Provider value={value}>
      {children}
    </HomeHeroContext.Provider>
  );
}

export function useHomeHero() {
  const ctx = useContext(HomeHeroContext);
  if (!ctx)
    throw new Error("useHomeHero must be used within a HomeHeroProvider");
  return ctx;
}
