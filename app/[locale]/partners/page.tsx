import Image from "next/image";
import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import { defaultLocale, isLocale, withLocale } from "../../../lib/locale";
import AboutShowcaseSection from "../../../components/about-showcase-section";
import { SkeletonFallback } from "../../../components/ui/skeleton-fallback";
import { getAboutContentOrNull } from "../../../src/lib/server/get-about";
import { PageHero } from "../../../components/page-hero";
import {
  getPartnersContentOrNull,
  getPartnersSeo,
} from "../../../src/lib/server/get-partners";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const seo = await getPartnersSeo(locale);
  return {
    title: seo.title ? `${seo.title} | PCF` : "PCF",
    description: seo.description,
  };
}

export default async function PartnersPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = isLocale(params.locale)
    ? (params.locale as Locale)
    : defaultLocale;
  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const aboutContent = await getAboutContentOrNull(locale);
  const partnersContent = await getPartnersContentOrNull(locale);
  const aboutCrumbLabel = locale === "ar" ? "من نحن" : "About Us";
  const currentLabel = locale === "ar" ? "الشركاء" : "Partners";
  const breadcrumbHome = locale === "ar" ? "الرئيسية" : "Home";

  const partnersHeading =
    partnersContent?.heading || (locale === "ar" ? "شركاؤنا" : "Our Partners");
  const partnersDescription = partnersContent?.description || "";
  const partnersList = partnersContent?.partners ?? [];

  const ctaHeading = locale === "ar" ? "كن شريكاً معنا" : "Become a partner";
  const ctaText =
    locale === "ar"
      ? "نصمم شراكات مرنة بحسب أهدافكم، مع تحديثات ميدانية وتقارير واضحة."
      : "We design flexible partnerships around your goals, with field updates and clear reporting.";
  const ctaHref = withLocale(locale, "/contact");
  const ctaLabel = locale === "ar" ? "ابدأ الشراكة" : "Start a partnership";

  return (
    <main dir={dir} data-locale={locale} className="bg-bg text-text">
      <PageHero
        title={partnersHeading || currentLabel}
        breadcrumbHome={breadcrumbHome}
        locale={locale}
        imageSrc="/A7M00471.jpg"
        breadcrumbs={[
          { label: aboutCrumbLabel, href: `/${locale}/about` },
          { label: currentLabel }
        ]}
      />

      {/* Partners */}
      <section id="partners" className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className={locale === "ar" ? "text-right" : "text-left"}>
            <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              {partnersHeading}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
              {partnersDescription}
            </p>
          </div>

          <div className="mt-10 grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {partnersList.map((partner) => {
              const imageContent = (
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />
              );

              return (
                <div
                  key={partner.name}
                  className="group relative flex aspect-video overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {partner.website ? (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0"
                      aria-label={partner.name}
                    >
                      {imageContent}
                    </a>
                  ) : (
                    <div className="absolute inset-0">
                      {imageContent}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-8 shadow-card sm:p-10">
            <div
              className="absolute inset-0 opacity-70"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 20% 20%, rgb(var(--color-primary-rgb) / 0.22), transparent 60%), radial-gradient(circle at 80% 10%, rgb(var(--color-secondary-rgb) / 0.18), transparent 55%)",
              }}
            />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className={locale === "ar" ? "text-right" : "text-left"}>
                <h3 className="text-2xl font-semibold text-text sm:text-3xl">
                  {ctaHeading}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  {ctaText}
                </p>
              </div>
              <a
                href={ctaHref}
                className="inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-glow transition hover:-translate-y-0.5"
              >
                {ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
