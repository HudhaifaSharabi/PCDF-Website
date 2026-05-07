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
import { api } from "../../lib/api-client";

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
  const metadataBase = host
    ? new URL(`${protocol}://${host}`)
    : new URL("https://pcfyemen.org");
  const pathname = headerList.get("x-pathname") ?? `/${locale}`;
  const restPath = stripLocaleFromPathname(pathname);

  const isAr = locale === "ar";
  const title = isAr
    ? "مؤسسة الرعاية النفسية التنموية | إغاثة وتمكين"
    : "PCF | Humanitarian Relief & Empowerment";
  const description = isAr
    ? "مؤسسة الرعاية النفسية التنموية منظمة غير حكومية رائدة تقدم الإغاثة الطارئة والرعاية الصحية والتعليم وبرامج الحماية للأسر النازحة في اليمن."
    : "PCF (Psychosocial & Community Foundation) is a leading Yemeni humanitarian NGO providing emergency relief, healthcare, education, child protection, and livelihood programs for displaced families.";
  const keywords = isAr
    ? ["إغاثة إنسانية", "يمن", "نازحون", "صحة نفسية", "حماية الطفل", "تعليم", "منظمة إنسانية", "PCF"]
    : ["Yemen humanitarian", "NGO", "relief", "child protection", "healthcare", "education", "displaced families", "PCF"];
  const ogImage = "/og-image.jpg";
  const canonical = withLocale(locale, restPath);

  return {
    title: {
      default: title,
      template: isAr ? `%s | مؤسسة PCF` : `%s | PCF Yemen`,
    },
    description,
    keywords,
    category: "humanitarian",
    icons: { icon: "/logo.svg", apple: "/logo.svg" },
    metadataBase,
    alternates: {
      canonical,
      languages: {
        ar: withLocale("ar", restPath),
        en: withLocale("en", restPath),
      },
    },
    openGraph: {
      type: "website",
      locale: isAr ? "ar_YE" : "en_US",
      alternateLocale: isAr ? "en_US" : "ar_YE",
      url: canonical,
      siteName: isAr ? "مؤسسة PCF" : "PCF Yemen",
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      site: "@PCFYemen",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    other: {
      "content-language": locale,
    },
  };
}

import { dinNextArabic, dinNextEnglish, expoArabic } from "../../src/lib/fonts";
import { cn } from "../../lib/utils";
import { OrganizationJsonLd } from "../../components/json-ld";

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
  const [initialNavbar, initialHero, contactPageData] = await Promise.all([
    getNavbar(locale).catch(() => []),
    getHomeHero(locale).catch(() => null),
    api.getContactPageData().catch(() => null),
  ]);
  
  const contactContent = contactPageData?.[locale] || null;
  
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
            <OrganizationJsonLd locale={locale} />
            {/* ✅ Performance: Suspense boundary for navbar */}
            <Suspense fallback={<NavbarSkeleton />}>
              <Navbar locale={locale} />
            </Suspense>
            
            {children}
            
            {/* ✅ Performance: Footer doesn't need Suspense as it's static */}
            <SiteFooter locale={locale} />
            
            {/* ✅ Performance: FAB needs minimal resources */}
            <FloatingContactButton locale={locale} dynamicContent={contactContent} />
          </div>
        </HomeHeroProvider>
      </NavbarProvider>
    </Providers>
  );
}
