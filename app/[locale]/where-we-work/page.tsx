import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "../../../components/page-hero";
import { WhereWeWorkMap } from "../../../components/where-we-work-map";
import type { Locale } from "../../../data/content";
import { defaultLocale, isLocale } from "../../../lib/locale";
import {
  getWhereWeWorkContentOrNull,
  getWhereWeWorkSeo,
} from "../../../src/lib/server/get-where-we-work";
import { SkeletonFallback } from "../../../components/ui/skeleton-fallback";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const seo = await getWhereWeWorkSeo(locale);

  return {
    title: seo.title ? `${seo.title} | PCF` : "PCF",
    description: seo.description,
  };
}

export default async function WhereWeWorkPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as Locale;
  const content = await getWhereWeWorkContentOrNull(locale);
  if (!content) {
    const direction = locale === "ar" ? "rtl" : "ltr";
    return <SkeletonFallback dir={direction} />;
  }
  const breadcrumbHome = locale === "ar" ? "الرئيسية" : "Home";
  const aboutCrumbLabel = locale === "ar" ? "من نحن" : "About Us";
  const currentLabel = locale === "ar" ? "أين نعمل" : "Where We Work";
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <main
      dir={direction}
      className="min-h-screen bg-bg/50 dark:bg-bg"
      data-locale={locale}
    >
      <PageHero
        title={content.title || currentLabel}
        breadcrumbHome={breadcrumbHome}
        locale={locale}
        imageSrc="/A7M00471.jpg"
        breadcrumbs={[
          { label: aboutCrumbLabel, href: `/${locale}/about` },
          { label: currentLabel }
        ]}
      />

      <section className="relative overflow-hidden bg-bg">
        <div className="relative flex flex-col px-6 pb-10 pt-16">

          <div className="mx-auto mt-6 flex w-full flex-1">
            <div className="h-full w-full overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card dark:border-border/20 dark:bg-surface/10">
              <WhereWeWorkMap
                locations={content.locations}
                className="h-[80vh] min-h-[520px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="space-y-6">
          <div>
            <h2 className="section-heading">{content.locationsTitle}</h2>
            <p className="section-subheading">{content.locationsDescription}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {content.locations.map((location) => (
              <article key={location.id} className="card-surface">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold text-text">
                    {location.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-muted">
                  {location.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
