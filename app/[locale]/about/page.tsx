import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { defaultLocale, isLocale } from "../../../lib/locale";
import { getAboutPageData } from "../../../src/lib/server/get-about-page";
import AboutPageClient from "./AboutPageClient";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale)
    ? (params.locale as "ar" | "en")
    : defaultLocale;
  const data = await getAboutPageData(locale);
  const seo = data?.page_meta;
  
  return {
    title: seo?.title ? `${seo.title} | PCF` : "PCF",
    description: seo?.description || "",
    keywords: seo?.keywords || [],
  };
}

function AboutSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-bg">
      <div className="h-[400px] w-full bg-slate-200 dark:bg-slate-800" />
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="h-12 w-64 bg-slate-200 dark:bg-slate-800 rounded-lg mb-8" />
            <div className="space-y-4">
              <div className="h-6 w-full bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-6 w-full bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
          </div>
          <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-[2rem]" />
        </div>
      </div>
    </div>
  );
}

export default async function AboutPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as "ar" | "en";
  const data = await getAboutPageData(locale);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Error loading page content</p>
      </div>
    );
  }

  return (
    <Suspense fallback={<AboutSkeleton />}>
      <AboutPageClient locale={locale} data={data} />
    </Suspense>
  );
}
