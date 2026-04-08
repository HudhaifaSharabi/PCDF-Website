import type { Metadata } from "next";
import type { Locale } from "../../../../data/content";
import { Breadcrumbs } from "../../../../components/ui/breadcrumbs";
import { api } from "../../../../lib/api-client";
import { defaultLocale, isLocale, withLocale } from "../../../../lib/locale";
import { notFound } from "next/navigation";
import SuccessStoryClient from "./SuccessStoryClient";

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  // @ts-ignore
  const item = await api.getSuccessStory(params.slug);
  if (!item) return {};

  // @ts-ignore
  const content = item.content[locale];
  return {
    title: `${content.title} | PCF`,
    description: content.summary,
  };
}

export default async function SuccessStoryDetailPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as Locale;
  // @ts-ignore
  const item = await api.getSuccessStory(params.slug);
  if (!item) notFound();

  // @ts-ignore
  const content = item.content[locale];
  const listHref = withLocale(locale, "/success-stories");
  
  // Fetch related stories (e.g. recent ones, or same project if needed)
  // For now, fetch latest 3 excluding current
  // @ts-ignore
  const allStories = await api.getSuccessStories();
  const relatedStories = allStories
    .filter((story) => story.id !== item.id)
    .slice(0, 3);

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} data-locale={locale} className="bg-bg text-text">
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
                label: locale === "ar" ? "قصص النجاح" : "Success Stories",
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
              {content.summary}
            </p>

            {/* <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-primary">
                {content.sector}
              </span>
              <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-secondary">
                {content.project}
              </span>
            </div> */}
          </div>
        </div>
      </section>

      <SuccessStoryClient
        locale={locale}
        item={item}
        content={content}
        relatedStories={relatedStories}
      />
    </main>
  );
}
