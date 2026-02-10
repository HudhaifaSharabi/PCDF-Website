import Image from "next/image";
import type { Metadata } from "next";
import type { Locale } from "../../../../data/content";
import { Breadcrumbs } from "../../../../components/ui/breadcrumbs";
import { getGalleryAlbumBySlug } from "../../../../src/lib/server/get-gallery";
import { defaultLocale, isLocale, withLocale } from "../../../../lib/locale";
import { notFound } from "next/navigation";
import GalleryClient from "./GalleryClient";

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const album = await getGalleryAlbumBySlug(params.slug);
  if (!album) return {};

  const content = album.content[locale];
  return {
    title: `${content.title} | PCF`,
    description: content.description,
  };
}

export default async function GalleryDetailPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as Locale;
  const album = await getGalleryAlbumBySlug(params.slug);
  if (!album) notFound();

  const content = album.content[locale];
  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const listHref = withLocale(locale, "/gallery");

  return (
    <main dir={dir} data-locale={locale} className="bg-bg text-text">
      <section className="relative overflow-hidden bg-bg">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 end-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 start-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-40">
          <Breadcrumbs
            locale={locale}
            items={[
              {
                label: locale === "ar" ? "معرض الصور" : "Gallery",
                href: listHref,
              },
            ]}
            currentLabel={content.title}
            showCurrent={true}
          />

          <div className={locale === "ar" ? "text-right" : "text-left"}>
            <p className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/70 px-4 py-2 text-xs font-semibold text-muted shadow-card">
              {content.governorate}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
              {content.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg">
              {content.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-primary">
                {content.sector}
              </span>
              <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-secondary">
                {content.project}
              </span>
              <span className="rounded-full border border-border/60 bg-bg/70 px-3 py-1 text-muted">
                {album.images.length} {locale === "ar" ? "صور" : "Photos"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/80 shadow-card">
            <div className="relative aspect-[16/9]">
              <Image
                src={album.cover.src}
                alt={album.cover.alt}
                fill
                sizes="(min-width: 1024px) 900px, 92vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <GalleryClient album={album} locale={locale} />
    </main>
  );
}
