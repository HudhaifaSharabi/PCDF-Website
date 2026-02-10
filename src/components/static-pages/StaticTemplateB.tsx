"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { withLocale } from "../../../lib/locale";
import { cn } from "../../../lib/utils";
import {
  getSectionId,
  HighlightIcon,
  RichTextBlock,
  StaticPageSection,
  StaticTemplateProps,
} from "./types";

type TabSection = {
  id: string;
  label: string;
  heading?: string;
  section: StaticPageSection;
};

export function StaticTemplateB({ content, dir, locale }: StaticTemplateProps) {
  const highlightIndex = content.sections.findIndex(
    (section) => section.type === "highlights"
  );
  const highlightSection =
    highlightIndex >= 0
      ? (content.sections[highlightIndex] as Extract<
          StaticPageSection,
          { type: "highlights" }
        >)
      : undefined;
  const ctaSection = content.sections.find(
    (section) => section.type === "cta"
  ) as Extract<StaticPageSection, { type: "cta" }> | undefined;
  const contentSections = content.sections.filter(
    (section, index) => index !== highlightIndex && section.type !== "cta"
  );
  const fallbackLabel =
    locale === "ar" ? "\u0627\u0644\u0642\u0633\u0645" : "Section";
  const tabSections: TabSection[] = contentSections.map((section, index) => {
    const heading =
      "heading" in section ? section.heading?.trim() || undefined : undefined;
    return {
      id: getSectionId(section, index),
      label: heading ?? `${fallbackLabel} ${index + 1}`,
      heading,
      section,
    };
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const resolvedIndex = tabSections.length
    ? Math.min(activeIndex, tabSections.length - 1)
    : 0;
  const activeTab = tabSections[resolvedIndex];
  const accentClass = dir === "rtl" ? "bg-gradient-to-l" : "bg-gradient-to-r";
  const eyebrow =
    locale === "ar"
      ? content.subtitle
        ? "\u0645\u0644\u062e\u0635 \u062a\u0646\u0641\u064a\u0630\u064a"
        : "\u0639\u0631\u0636 \u062a\u0646\u0641\u064a\u0630\u064a"
      : content.subtitle
      ? "Executive Overview"
      : "Showcase";

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (!tabSections.length) return;

    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") {
      return;
    }

    event.preventDefault();
    const direction = dir === "rtl" ? -1 : 1;
    let nextIndex = index;

    if (key === "ArrowRight") {
      nextIndex = (index + direction + tabSections.length) % tabSections.length;
    } else if (key === "ArrowLeft") {
      nextIndex =
        (index - direction + tabSections.length) % tabSections.length;
    } else if (key === "Home") {
      nextIndex = 0;
    } else if (key === "End") {
      nextIndex = tabSections.length - 1;
    }

    setActiveIndex(nextIndex);
  };

  const renderSectionBody = (section: StaticPageSection) => {
    if (section.type === "richtext") {
      return (
        <RichTextBlock
          html={section.bodyHtml}
          className="mt-4 text-base leading-7 [&_p]:text-base [&_p]:leading-7"
        />
      );
    }

    if (section.type === "bullets") {
      return (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {section.items.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-border/60 bg-surface/80 px-4 py-3 text-sm text-muted shadow-sm dark:border-border/20 dark:bg-surface/10"
            >
              <div className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                <span>{item}</span>
              </div>
            </li>
          ))}
        </ul>
      );
    }

    if (section.type === "highlights") {
      return (
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {section.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border/60 bg-surface/80 p-5 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10"
            >
              <div className="flex items-center gap-3 text-primary">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/10">
                  <HighlightIcon name={item.icon} />
                </div>
                <dt className="text-sm font-semibold text-text">
                  {item.title}
                </dt>
              </div>
              <dd className="mt-2 text-sm text-muted">
                {item.desc}
              </dd>
            </div>
          ))}
        </dl>
      );
    }

    if (section.type === "gallery") {
      return (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {section.images.map((image) => (
            <figure
              key={image.src}
              className="group overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card dark:border-border/20 dark:bg-surface/10"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 260px, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/70 via-surface/10 to-transparent dark:from-bg/70 dark:via-bg/10 dark:to-transparent" />
              </div>
              <figcaption className="px-4 pb-4 pt-3 text-xs uppercase tracking-[0.2em] text-muted/80">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <section
      dir={dir}
      className="relative overflow-hidden bg-gradient-to-br from-bg via-surface to-bg py-24"
      aria-label={content.title}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 start-8 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 end-8 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-primary/80">
              {eyebrow}
            </p>
            <h1 className="section-heading text-4xl sm:text-5xl">
              {content.title}
            </h1>
            {content.subtitle && (
              <p className="section-subheading">{content.subtitle}</p>
            )}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card dark:border-border/20 dark:bg-surface/10">
            <div className="relative aspect-[4/3]">
              <Image
                src={content.cover?.src ?? "/pcf-human-stories.jpg"}
                alt={content.cover?.alt ?? content.title}
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/75 via-surface/20 to-transparent dark:from-bg/80 dark:via-bg/20 dark:to-transparent" />
              <div className="hero-overlay absolute inset-0 opacity-70" />
            </div>
          </div>
        </div>

        {highlightSection && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlightSection.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/60 bg-surface/80 px-4 py-4 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10"
              >
                <div className="flex items-center gap-3 text-primary">
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/10">
                    <HighlightIcon name={item.icon} />
                  </div>
                  <p className="text-sm font-semibold text-text">
                    {item.title}
                  </p>
                </div>
                <p className="mt-2 text-xs text-muted/80">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-14">
          {tabSections.length > 0 && (
            <div className="hidden md:block">
              <div
                role="tablist"
                aria-label="Content sections"
                className="flex flex-wrap gap-2"
              >
                {tabSections.map((tab, index) => {
                  const isActive = index === resolvedIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={cn(
                        "rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60",
                        isActive
                          ? "bg-primary text-on-primary shadow-glow"
                          : "border border-border/60 bg-surface/70 text-muted hover:bg-surface/90 dark:border-border/20 dark:bg-surface/10"
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab && (
                <div
                  role="tabpanel"
                  id={`panel-${activeTab.id}`}
                  aria-labelledby={`tab-${activeTab.id}`}
                  className="relative mt-6 overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card dark:border-border/20 dark:bg-surface/10"
                >
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 h-1",
                      accentClass,
                      "from-primary to-secondary"
                    )}
                  />
                  <div className="relative p-8">
                    <h2 className="section-heading text-2xl">
                      {activeTab.heading ?? activeTab.label}
                    </h2>
                    {renderSectionBody(activeTab.section)}
                  </div>
                </div>
              )}
            </div>
          )}

          {tabSections.length > 0 && (
            <div className="space-y-4 md:hidden">
              {tabSections.map((tab, index) => {
                const isOpen = index === resolvedIndex;

                return (
                  <div
                    key={tab.id}
                    className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card dark:border-border/20 dark:bg-surface/10"
                  >
                    <div
                      className={cn(
                        "absolute inset-x-0 top-0 h-1",
                        accentClass,
                        "from-primary to-secondary"
                      )}
                    />
                    <button
                      type="button"
                      id={`accordion-${tab.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`accordion-panel-${tab.id}`}
                      onClick={() => setActiveIndex(index)}
                      className="relative flex w-full items-center justify-between px-6 py-4 text-start text-sm font-semibold text-text"
                    >
                      <span>{tab.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition",
                          isOpen
                            ? "rotate-180 text-primary"
                            : "text-muted/80"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`accordion-panel-${tab.id}`}
                        role="region"
                        aria-labelledby={`accordion-${tab.id}`}
                        className="relative px-6 pb-6"
                      >
                        {renderSectionBody(tab.section)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {ctaSection && (
          <div className="mt-16">
            <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 p-8 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10">
              <div
                className="absolute inset-0 opacity-70"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at top, rgb(var(--color-primary-rgb) / 0.25), transparent 60%)",
                }}
              />
              <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <h2 className="section-heading text-2xl">
                    {ctaSection.heading}
                  </h2>
                  {ctaSection.desc && (
                    <p className="text-sm text-muted">
                      {ctaSection.desc}
                    </p>
                  )}
                </div>
                <Link
                  href={withLocale(locale, ctaSection.button.href)}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-glow transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60"
                >
                  {ctaSection.button.label}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
