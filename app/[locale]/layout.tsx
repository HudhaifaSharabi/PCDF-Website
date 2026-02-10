import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HomeHeroProvider } from "../../components/home-hero-provider";
import { NavbarProvider } from "../../components/navbar-provider";

import { Navbar } from "../../components/navbar";
import { Providers } from "../../components/providers";
import { SiteFooter } from "../../components/site-footer";
import { FloatingContactButton } from "../../components/floating-contact-button";
import type { Locale } from "../../data/content";
import { getHomeHero } from "../../src/lib/server/get-home-hero";
import { getNavbar } from "../../src/lib/server/get-navbar";

import {
  defaultLocale,
  isLocale,
  locales,
  stripLocaleFromPathname,
  withLocale,
} from "../../lib/locale";

const baseMetadata = {
  title: "PCF | Humanitarian Relief & Empowerment",
  description:
    "PCF is a humanitarian NGO providing emergency relief, healthcare, education, and protection programs for displaced families across the region.",
};

export const dynamicParams = false;

// ✅ Performance: ISR instead of SSR
export const revalidate = 60; // Revalidate every 60 seconds

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const headerList = headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "https";
  const metadataBase = host ? new URL(`${protocol}://${host}`) : undefined;
  const pathname = headerList.get("x-pathname") ?? `/${locale}`;
  const restPath = stripLocaleFromPathname(pathname);

  const isAr = locale === "ar";
  const title = isAr
    ? "مؤسسة الرعاية النفسية التنموية | إغاثة وتمكين"
    : "PCF | Humanitarian Relief & Empowerment";
  const description = isAr
    ? "مؤسسة الرعاية النفسية التنموية منظمة غير حكومية تقدم الإغاثة الطارئة والرعاية الصحية والتعليم وبرامج الحماية للأسر النازحة."
    : "PCF is a humanitarian NGO providing emergency relief, healthcare, education, and protection programs for displaced families across the region.";

  return {
    title,
    description,
    icons: {
      icon: "/logo.svg",
    },
    metadataBase,
    alternates: {
      canonical: withLocale(locale, restPath),
      languages: {
        ar: withLocale("ar", restPath),
        en: withLocale("en", restPath),
      },
    },
    other: {
      "content-language": locale,
    },
  };
}

import { dinNextArabic, dinNextEnglish, expoArabic } from "../../src/lib/fonts";
import { cn } from "../../lib/utils";

// ✅ Performance: Loading fallback component
function NavbarSkeleton() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 border-b border-border/20 bg-surface/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="h-8 w-32 animate-pulse rounded bg-border/20" />
          <div className="flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 w-16 animate-pulse rounded bg-border/20" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  const locale: Locale = params.locale;
  
  // ✅ Performance: Non-blocking data fetching with error handling
  const [initialNavbar, initialHero] = await Promise.all([
    getNavbar(locale).catch(() => []),
    getHomeHero(locale).catch(() => null),
  ]);
  
  return (
    <Providers locale={locale}>
      <NavbarProvider initialItems={initialNavbar}>
        <HomeHeroProvider initialData={initialHero}>
          <div
            className={cn(
              "bg-bg text-text",
              expoArabic.variable,
              dinNextArabic.variable,
              dinNextEnglish.variable
            )}
          >
            {/* ✅ Performance: Suspense boundary for navbar */}
            <Suspense fallback={<NavbarSkeleton />}>
              <Navbar locale={locale} />
            </Suspense>
            
            {children}
            
            {/* ✅ Performance: Footer doesn't need Suspense as it's static */}
            <SiteFooter locale={locale} />
            
            {/* ✅ Performance: FAB needs minimal resources */}
            <FloatingContactButton locale={locale} />
          </div>
        </HomeHeroProvider>
      </NavbarProvider>
    </Providers>
  );
}
