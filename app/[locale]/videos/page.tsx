import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import { getVideos } from "../../../src/lib/server/get-videos";
import { defaultLocale, isLocale } from "../../../lib/locale";
import VideoGalleryClient from "./VideoGalleryClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const title =
    locale === "ar" ? "معرض الفيديو | PCF" : "Video Gallery | PCF";
  const description =
    locale === "ar"
      ? "فيديوهات من الميدان تُعرض داخل الصفحة."
      : "Field videos that play in-page.";

  return { title, description };
}

export default async function VideoGalleryPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = isLocale(params.locale)
    ? (params.locale as Locale)
    : defaultLocale;
  const videos = await getVideos();

  const title = locale === "ar" ? "معرض الفيديوهات" : "Videos Gallery";
  const description =
    locale === "ar"
      ? "اضغط على أي فيديو ليفتح ويعمل داخل الصفحة"
      : "Click any video to play it inside the page";

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} data-locale={locale}>
      <VideoGalleryClient
        locale={locale}
        videos={videos}
        title={title}
        description={description}
      />
    </main>
  );
}
