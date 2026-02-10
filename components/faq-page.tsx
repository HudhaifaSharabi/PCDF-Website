import {
  ChevronDown,
  Compass,
  Globe,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import type { Locale } from "../data/content";
import type { FaqPageContent } from "../src/lib/server/get-faqs";
import { isExternalHref, withLocale } from "../lib/locale";
import { Breadcrumbs } from "./ui/breadcrumbs";

const sectionIcons = {
  compass: Compass,
  heart: HeartHandshake,
  globe: Globe,
  shield: ShieldCheck,
};

function resolveHref(locale: Locale, href: string) {
  if (!href) return "#";
  if (isExternalHref(href)) return href;
  return withLocale(locale, href);
}

export function FaqPage({
  locale,
  content,
}: {
  locale: Locale;
  content: FaqPageContent;
}) {
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <main
      dir={direction}
      className="min-h-screen bg-bg/50 dark:bg-bg"
      data-locale={locale}
    >
      <section className="relative min-h-[50vh] overflow-hidden bg-secondary">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/pcf-human-stories.jpg"
            alt={content.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-secondary/70" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top, rgb(var(--color-primary-rgb) / 0.25), transparent 60%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex min-h-[50vh] w-full max-w-6xl flex-col px-6">
          <div className="pt-28">
            <Breadcrumbs locale={locale} currentLabel={content.title} />
          </div>

          <div className="flex flex-1 items-center pb-12">
            <div className="max-w-3xl space-y-4 text-inverse">
              <h1 className="inline-block overflow-visible pt-2 pb-2 text-5xl font-extrabold leading-[1.3] tracking-tight text-transparent sm:text-6xl lg:text-7xl bg-clip-text bg-gradient-to-l from-inverse via-primary/70 to-primary drop-shadow-[0_18px_40px_rgb(var(--color-secondary-rgb)_/_0.45)]">
                {content.title}
              </h1>
              <p className="text-lg text-inverse/85">{content.subtitle}</p>
              <p className="text-base text-inverse/70">{content.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="space-y-6">
          <div>
            <h2 className="section-heading">{content.topicsTitle}</h2>
            <p className="section-subheading">{content.topicsDescription}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.sections.map((section) => {
              const Icon = sectionIcons[section.icon] ?? Sparkles;

              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group rounded-3xl border border-border/60 bg-surface/80 p-5 shadow-card transition hover:-translate-y-1 hover:border-primary/40 dark:border-border/20 dark:bg-surface/10"
                >
                  <div className="flex items-center gap-3 text-primary">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-text">
                      {section.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-muted">
                    {section.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {section.items.length} {content.questionCountLabel}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="space-y-10">
          <div>
            <h2 className="section-heading">{content.questionsTitle}</h2>
            <p className="section-subheading">{content.questionsDescription}</p>
          </div>

          {content.sections.map((section, sectionIndex) => (
            <div key={section.id} id={section.id} className="scroll-mt-28">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-semibold text-text">
                    {section.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted/80">
                    {section.description}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-[0.3em] text-primary/70">
                  {section.items.length} {content.questionCountLabel}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {section.items.map((item, itemIndex) => (
                  <details
                    key={item.id}
                    className="group relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card backdrop-blur transition dark:border-border/20 dark:bg-surface/10"
                    open={sectionIndex === 0 && itemIndex === 0}
                  >
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 transition group-open:opacity-100" />
                    <summary className="flex cursor-pointer items-start justify-between gap-4 px-6 py-5 text-start text-base font-semibold text-text [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <span className="mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-surface/80 text-primary shadow-sm transition group-open:bg-primary group-open:text-on-primary dark:border-border/20 dark:bg-surface/10 dark:group-open:bg-primary">
                        <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-sm leading-relaxed text-muted">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 p-8 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10">
          <div
            className="absolute inset-0 opacity-70"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at top, rgb(var(--color-primary-rgb) / 0.2), transparent 60%)",
            }}
          />
          <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <h2 className="section-heading text-2xl">{content.cta.title}</h2>
              <p className="text-sm text-muted">
                {content.cta.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={resolveHref(locale, content.cta.primary.href)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-glow transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60"
              >
                {content.cta.primary.label}
              </a>
              {content.cta.secondary && (
                <a
                  href={resolveHref(locale, content.cta.secondary.href)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60"
                >
                  {content.cta.secondary.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
