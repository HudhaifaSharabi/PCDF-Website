import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale } from "../../../lib/locale";
import { getAboutSeo } from "../../../src/lib/server/get-about";
import AboutPageClient from "./AboutPageClient";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale)
    ? (params.locale as "ar" | "en")
    : defaultLocale;
  const seo = await getAboutSeo(locale);
  return {
    title: seo.title ? `${seo.title} | PCF` : "PCF",
    description: seo.description,
  };
}

export default async function AboutPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as "ar" | "en";

  return <AboutPageClient locale={locale} />;
}
