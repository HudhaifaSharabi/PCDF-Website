import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import { defaultLocale, isLocale } from "../../../lib/locale";
import DocumentClient from "./DocumentClient";
import {
  getDocumentsContentOrNull,
  getDocumentsSeo,
} from "../../../src/lib/server/get-documents";
import { SkeletonFallback } from "../../../components/ui/skeleton-fallback";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const seo = await getDocumentsSeo(locale);

  return {
    title: seo.title ? `${seo.title} | PCF` : "PCF",
    description: seo.description,
  };
}

export default async function DocumentsPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = isLocale(params.locale) ? (params.locale as Locale) : defaultLocale;
  const direction = locale === "ar" ? "rtl" : "ltr";
  const content = await getDocumentsContentOrNull(locale);

  if (!content) {
    return <SkeletonFallback dir={direction} />;
  }

  return (
    <main dir={direction} data-locale={locale}>
      <DocumentClient
        locale={locale}
        items={content.items}
        filters={content.filters}
        title={content.title}
        description={content.description}
      />
    </main>
  );
}
