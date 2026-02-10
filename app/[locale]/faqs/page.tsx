import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqPage } from "../../../components/faq-page";
import type { Locale } from "../../../data/content";
// import { faqContent } from "../../../data/faqs";
import { getFaqContent } from "../../../src/lib/server/get-faqs";
import { defaultLocale, isLocale } from "../../../lib/locale";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const content = await getFaqContent(locale as Locale);

  const titleStr = content.title || (locale === "ar" ? "الأسئلة الشائعة" : "Faqs");

  return {
    title: `${titleStr} | PCF`,
    description: content.subtitle,
  };
}

export default async function FaqsPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as Locale;
  const content = await getFaqContent(locale);

  return <FaqPage locale={locale} content={content} />;
}
