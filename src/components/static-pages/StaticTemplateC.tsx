"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { withLocale } from "../../../lib/locale";
import { cn } from "../../../lib/utils";
import {
  getSectionId,
  HighlightIcon,
  RichTextBlock,
  StaticPageSection,
  StaticTemplateProps,
} from "./types";

/* ---------------------------
   Lightbox via Portal
---------------------------- */
function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

function Lightbox({
  open,
  onClose,
  src,
  alt,
  indexLabel,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  indexLabel?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useLockBodyScroll(open);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-secondary/70 backdrop-blur-sm p-4"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-[1100px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border/30 bg-secondary/40 shadow-2xl">
              <div className="relative h-[min(75vh,760px)] w-full">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 1100px, 92vw"
                  className="object-contain"
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 10%, rgb(var(--color-primary-rgb) / 0.18), transparent 55%)",
                  }}
                />
              </div>

              <div className="flex items-center justify-between px-5 py-4 text-xs text-inverse/70">
                <span>{indexLabel ?? ""}</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-inverse/10 px-3 py-1.5 text-inverse/80 hover:bg-inverse/15"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* ---------------------------
   Gallery (compact thumbs)
---------------------------- */
function FieldGallery({
  images,
  dir,
}: {
  images: { src: string; alt: string }[];
  dir: "rtl" | "ltr";
}) {
  const safe = useMemo(() => (images ?? []).filter((x) => x?.src), [images]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!safe.length) return null;

  const open = openIndex !== null && !!safe[openIndex];

  return (
    <>
      <div className="mt-6">
        <div
          className={cn(
            "flex gap-3 overflow-x-auto pb-2",
            "snap-x snap-mandatory",
            "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            dir === "rtl" ? "flex-row-reverse" : "flex-row"
          )}
        >
          {safe.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setOpenIndex(i)}
              className={cn(
                "group relative flex-none snap-start overflow-hidden",
                "h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32",
                "rounded-2xl border border-border/30 bg-surface/10 shadow-card backdrop-blur",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              )}
              aria-label={img.alt || `image-${i + 1}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 128px, 96px"
                className="object-cover transition duration-300 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/55 via-transparent to-transparent opacity-90" />
              <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <div
                  className="absolute -inset-16"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 20%, rgb(var(--color-primary-rgb) / 0.18), transparent 55%)",
                  }}
                />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-muted/70">
          <span>{safe.length} صور</span>
          <span className="opacity-80">اضغط للتكبير</span>
        </div>
      </div>

      {open && safe[openIndex!] && (
        <Lightbox
          open={open}
          onClose={() => setOpenIndex(null)}
          src={safe[openIndex!].src}
          alt={safe[openIndex!].alt}
          indexLabel={`${openIndex! + 1}/${safe.length}`}
        />
      )}
    </>
  );
}

/* ---------------------------
   Better Highlights (Programs)
---------------------------- */
function ProgramsGrid({
  items,
  locale,
}: {
  items: { title: string; desc: string; icon?: string }[];
  locale: string;
}) {
  const label = locale === "ar" ? "برنامج" : "Program";

  return (
    <div className="mt-6 space-y-4">
      {items.map((item, idx) => (
        <div
          key={item.title}
          className={cn(
            "group relative w-full",
            "rounded-3xl border border-border/30 bg-surface/10 p-6",
            "shadow-card backdrop-blur transition",
            "hover:-translate-y-0.5"
          )}
        >
          {/* glow خفيف */}
          <div className="pointer-events-none absolute -top-24 start-1/3 h-56 w-56 rounded-full bg-primary/15 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

          <div className="flex items-start gap-4">
            {/* icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
              <HighlightIcon name={item.icon} />
            </div>

            {/* content */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-primary/80">
                    {label} {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-text">
                    {item.title}
                  </h3>
                </div>

                <span className="rounded-full bg-surface/10 px-3 py-1 text-[11px] text-muted/80 ring-1 ring-border/20">
                  {locale === "ar" ? "أبرز" : "Key"}
                </span>
              </div>

              <p className="mt-3 text-sm leading-7 text-muted">
                {item.desc}
              </p>

              <div className="mt-4 flex items-center gap-3 text-xs text-muted/70">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary/70" />
                  {locale === "ar" ? "أثر قابل للقياس" : "Measurable impact"}
                </span>
                <span className="h-px flex-1 bg-border/30" />
                <span className="opacity-80">
                  {locale === "ar" ? "استكشف" : "Explore"}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------
   Main Template
---------------------------- */
export function StaticTemplateC({ content, dir, locale }: StaticTemplateProps) {
  const ctaSection = content.sections.find(
    (section) => section.type === "cta"
  ) as Extract<StaticPageSection, { type: "cta" }> | undefined;

  const chapters = content.sections.filter((section) => section.type !== "cta");

  const eyebrow =
    locale === "ar"
      ? content.subtitle
        ? "حكاية سينمائية"
        : "قصة غامرة"
      : content.subtitle
      ? "Cinematic Story"
      : "Immersive Story";

  const chapterLabel = locale === "ar" ? "فصل" : "Chapter";

  const linePositionClass =
    dir === "rtl"
      ? "end-6 lg:end-1/2 lg:translate-x-1/2"
      : "start-6 lg:start-1/2 lg:-translate-x-1/2";

  const dotPositionClass =
    dir === "rtl"
      ? "end-6 lg:end-1/2 lg:translate-x-1/2"
      : "start-6 lg:start-1/2 lg:-translate-x-1/2";

  const renderChapterContent = (section: StaticPageSection) => {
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
        <ul className="mt-6 space-y-4 text-sm text-muted">
          {section.items.map((item, itemIndex) => (
            <li key={item} className="relative ps-10">
              <span className="absolute start-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <span>{item}</span>
              {itemIndex < section.items.length - 1 && (
                <span
                  className="absolute start-3 top-7 h-full w-px bg-primary/20"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ul>
      );
    }

    if (section.type === "highlights") {
      // This is your "أبرز البرامج" section: upgraded UI.
      return <ProgramsGrid items={section.items} locale={locale} />;
    }

    if (section.type === "gallery") {
      return <FieldGallery images={section.images} dir={dir} />;
    }

    return null;
  };

  return (
    <section
      dir={dir}
      className="relative overflow-hidden bg-bg py-24"
      aria-label={content.title}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 start-1/4 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute top-40 end-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -bottom-40 start-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.6 }}
          className="space-y-8"
        >
          <div className="max-w-3xl space-y-3">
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

          {content.cover && (
            <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/70 shadow-card dark:border-border/20 dark:bg-surface/10">
              <div className="relative aspect-[16/9]">
                <Image
                  src={content.cover.src}
                  alt={content.cover.alt}
                  fill
                  sizes="(min-width: 1024px) 900px, 100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/75 via-surface/20 to-transparent dark:from-bg/80 dark:via-bg/20 dark:to-transparent" />
                <div className="hero-overlay absolute inset-0 opacity-60" />
              </div>
            </div>
          )}
        </motion.header>

        <div className="relative mt-16">
          <div
            className={cn(
              "pointer-events-none absolute inset-y-0 w-1 opacity-80",
              linePositionClass,
              "timeline-line"
            )}
            aria-hidden="true"
          />

          <div className="relative space-y-12">
            {chapters.map((section, index) => {
              const sectionId = getSectionId(section, index);
              const heading =
                "heading" in section ? section.heading : undefined;

              const alignToEnd =
                dir === "rtl" ? index % 2 === 0 : index % 2 === 1;

              const columnClass = alignToEnd
                ? "lg:col-start-3 lg:justify-self-end"
                : "lg:col-start-1 lg:justify-self-start";

              return (
                <motion.article
                  key={sectionId}
                  id={sectionId}
                  className="relative scroll-mt-28"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.35 }}
                >
                  <span
                    className={cn(
                      "absolute top-8 z-10",
                      dotPositionClass,
                      "timeline-dot"
                    )}
                    aria-hidden="true"
                  />

                  <div className="relative ps-14 lg:grid lg:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] lg:gap-10 lg:ps-0">
                    <div className={columnClass}>
                      <div className="rounded-[2.5rem] border border-border/60 bg-surface/75 p-8 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10">
                        <p className="text-xs uppercase tracking-[0.3em] text-primary/80">
                          {chapterLabel} {String(index + 1).padStart(2, "0")}
                        </p>

                        {heading && (
                          <h2 className="section-heading mt-3 text-2xl">
                            {heading}
                          </h2>
                        )}

                        {renderChapterContent(section)}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {ctaSection && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.4 }}
            className="mt-20"
          >
            <div className="parallax-cta relative overflow-hidden rounded-[2.5rem] px-10 py-12 text-inverse shadow-glow">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at top, rgb(var(--color-surface-rgb) / 0.35), transparent 55%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 80% 20%, rgb(var(--color-surface-rgb) / 0.25), transparent 60%)",
                }}
              />
              <div className="relative space-y-4">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {ctaSection.heading}
                </h2>
                {ctaSection.desc && (
                  <p className="max-w-2xl text-sm text-inverse/80 sm:text-base">
                    {ctaSection.desc}
                  </p>
                )}
                <Link
                  href={withLocale(locale, ctaSection.button.href)}
                  className="inline-flex items-center justify-center rounded-full bg-surface px-6 py-3 text-sm font-semibold text-text shadow-glow transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse/70"
                >
                  {ctaSection.button.label}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
