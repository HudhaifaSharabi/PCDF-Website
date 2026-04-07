import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import { getGalleryAlbums } from "../../../src/lib/server/get-gallery";
import { defaultLocale, isLocale } from "../../../lib/locale";
import GalleryClient from "./GalleryClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const title = locale === "ar" ? "معرض الصور | PCF" : "Gallery | PCF";
  const description =
    locale === "ar"
      ? "ألبومات صور المشاريع مفلترة حسب كل مشروع."
      : "Project photo albums, grouped by project.";

  return { title, description };
}

export default async function GalleryPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { project?: string };
}) {
  const locale = isLocale(params.locale) ? (params.locale as Locale) : defaultLocale;
  const albums = await getGalleryAlbums(searchParams.project);

  const title = locale === "ar" ? "معرض الصور" : "Gallery";
  const description =
    locale === "ar"
      ? "عرض ألبومات الصور بحسب كل مشروع وموقع العمل."
      : "Browse albums by project and location.";

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} data-locale={locale}>
      <GalleryClient
        locale={locale}
        albums={albums}
        title={title}
        description={description}
        imageSrc="/A7M00471.jpg"
      />
    </main>
  );
}
