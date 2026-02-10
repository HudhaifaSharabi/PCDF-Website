import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Eye,
  FileText,
  Flag,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { withLocale } from "../../../lib/locale";
import {
  getSectionId,
  HighlightIcon,
  RichTextBlock,
  StaticPageContent,
  StaticPageIdentity,
  StaticPageProfileFile,
  StaticTemplateProps,
} from "./types";

const sentenceRegex = /(.+?[.!?\u061f\u06d4])(\s|$)/;

function stripHtml(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getPullQuote(html: string) {
  const text = stripHtml(html);
  if (!text) return "";
  const match = text.match(sentenceRegex);
  const sentence = match ? match[1] : text.slice(0, 160);
  if (sentence.length < 60) return "";
  return sentence;
}

type HeroImage = {
  src?: string;
  alt?: string;
};

const defaultProfileFiles: StaticPageProfileFile[] = [
  { href: "/files/PCF-profile-ar.pdf", language: "ar" },
  { href: "/files/PCF-profile-en.pdf", language: "en" },
];

function getHeroImages(content: StaticPageContent) {
  const images: HeroImage[] = [];
  if (content.cover) {
    images.push(content.cover);
  }

  const galleryImages = content.sections.flatMap((section) =>
    section.type === "gallery" ? section.images : [],
  );

  for (const image of galleryImages) {
    if (images.length >= 3) break;
    if (!images.some((item) => item.src === image.src)) {
      images.push(image);
    }
  }

  while (images.length < 3) {
    images.push({});
  }

  return images.slice(0, 3);
}

function CollageTile({
  image,
  title,
  className,
  sizes,
}: {
  image: HeroImage;
  title: string;
  className: string;
  sizes: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10 ${className}`}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt ?? title}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-surface/80 via-surface/40 to-transparent dark:from-bg/80 dark:via-bg/40 dark:to-transparent" />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
    </div>
  );
}

function ImageCollage({
  images,
  title,
}: {
  images: HeroImage[];
  title: string;
}) {
  const [main, top, bottom] = images;

  return (
    <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-4 p-4">
      <CollageTile
        image={main}
        title={title}
        className="col-span-4 row-span-6"
        sizes="(min-width: 1024px) 520px, 80vw"
      />
      <CollageTile
        image={top}
        title={title}
        className="col-span-2 row-span-3"
        sizes="(min-width: 1024px) 240px, 40vw"
      />
      <CollageTile
        image={bottom}
        title={title}
        className="col-span-2 row-span-3"
        sizes="(min-width: 1024px) 240px, 40vw"
      />
    </div>
  );
}

function IdentityCardsSection({
  locale,
  dir,
  overview,
  identity,
}: {
  locale: StaticTemplateProps["locale"];
  dir: StaticTemplateProps["dir"];
  overview?: string;
  identity?: StaticPageIdentity;
}) {
  const isRtl = dir === "rtl";
  const sectionTitle =
    locale === "ar" ? "\u0647\u0648\u064a\u062a\u0646\u0627" : "Our Identity";
  const sectionSubtitle =
    locale === "ar"
      ? "\u0644\u0645\u062d\u0629 \u0633\u0631\u064a\u0639\u0629 \u0639\u0646 \u0645\u0646 \u0646\u062d\u0646 \u0648\u0645\u0627 \u0646\u0639\u0645\u0644 \u0644\u0627\u062c\u0644\u0647."
      : "A quick view of who we are and what guides our work.";
  const aboutFallback =
    locale === "ar"
      ? "\u0645\u0646\u0638\u0645\u0629 \u0627\u0646\u0633\u0627\u0646\u064a\u0629 \u062a\u0639\u0645\u0644 \u0639\u0644\u0649 \u062f\u0639\u0645 \u0627\u0644\u0645\u062c\u062a\u0645\u0639\u0627\u062a \u0628\u0643\u0631\u0627\u0645\u0629 \u0648\u0628\u062d\u0644\u0648\u0644 \u0645\u0633\u062a\u062f\u0627\u0645\u0629."
      : "A humanitarian organization supporting communities with dignity and sustainable solutions.";
  const identityAbout = identity?.about?.trim();
  const aboutText =
    identityAbout ||
    (overview && overview.length <= 140 ? overview : aboutFallback);

  const values =
    identity?.values && identity.values.length
      ? identity.values
      : locale === "ar"
        ? [
            "\u0627\u0644\u0631\u062d\u0645\u0629",
            "\u0627\u0644\u0646\u0632\u0627\u0647\u0629",
            "\u0627\u0644\u0634\u0641\u0627\u0641\u064a\u0629",
            "\u0627\u0644\u0627\u062b\u0631",
          ]
        : ["Compassion", "Integrity", "Transparency", "Impact"];

  const goals =
    identity?.goals && identity.goals.length
      ? identity.goals
      : locale === "ar"
        ? [
            "\u062a\u0648\u0633\u064a\u0639 \u0627\u0644\u0648\u0635\u0648\u0644",
            "\u062d\u0644\u0648\u0644 \u0645\u0633\u062a\u062f\u0627\u0645\u0629",
            "\u062a\u0639\u0632\u064a\u0632 \u0627\u0644\u0634\u0631\u0627\u0643\u0627\u062a",
          ]
        : ["Expand reach", "Sustainable solutions", "Stronger partnerships"];

  const visionText =
    identity?.vision?.trim() ||
    (locale === "ar"
      ? "\u062d\u064a\u0627\u0629 \u0643\u0631\u064a\u0645\u0629 \u0648\u0645\u062c\u062a\u0645\u0639\u0627\u062a \u0642\u0627\u062f\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0646\u0645\u0648."
      : "A dignified life and resilient communities that can thrive.");

  const missionText =
    identity?.mission?.trim() ||
    (locale === "ar"
      ? "\u062a\u0642\u062f\u064a\u0645 \u062f\u0639\u0645 \u0641\u0639\u0627\u0644 \u0648\u0634\u0631\u0627\u0643\u0627\u062a \u0645\u0648\u062b\u0648\u0642\u0629 \u0644\u062a\u062d\u0642\u064a\u0642 \u0627\u062b\u0631 \u0637\u0648\u064a\u0644 \u0627\u0644\u0627\u0645\u062f."
      : "Deliver targeted support and trusted partnerships for lasting impact.");

  return (
    <section className="mt-12 space-y-10" aria-label={sectionTitle}>
      <div className={isRtl ? "text-right" : "text-left"}>
        <p className="text-xs uppercase tracking-[0.35em] text-primary/80">
          {sectionTitle}
        </p>
        <p className="mt-2 text-sm text-muted">{sectionSubtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div
          className={`relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface/80 to-secondary/10 p-6 shadow-card backdrop-blur ${
            isRtl ? "text-right" : "text-left"
          }`}
        >
          <div className="absolute -top-16 end-6 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
          <div className="absolute -bottom-16 start-6 h-24 w-24 rounded-full bg-secondary/20 blur-2xl" />
          <div
            className={`relative flex items-center gap-4 ${
              isRtl ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Users className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-primary/80">
                {locale === "ar"
                  ? "\u0645\u0646 \u0646\u062d\u0646"
                  : "About Us"}
              </p>
              <h3 className="text-lg font-semibold text-text">
                {locale === "ar"
                  ? "\u0646\u0635\u0646\u0639 \u0627\u0644\u0623\u062b\u0631 \u0628\u0642\u064a\u0645\u0629 \u0625\u0646\u0633\u0627\u0646\u064a\u0629"
                  : "People-first impact, rooted in dignity"}
              </h3>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">{aboutText}</p>
        </div>

        <div className="grid gap-6">
          <div
            className={`group relative overflow-hidden rounded-3xl border border-primary/20 bg-surface/80 p-6 shadow-card backdrop-blur ${
              isRtl ? "text-right" : "text-left"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/20 opacity-80" />
            <div className="relative">
              <div
                className={`flex items-center gap-3 ${
                  isRtl ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-text">
                  {locale === "ar"
                    ? "\u0631\u0624\u064a\u062a\u0646\u0627"
                    : "Vision"}
                </h3>
              </div>
              <p className="mt-3 text-sm text-muted">{visionText}</p>
            </div>
          </div>

          <div
            className={`group relative overflow-hidden rounded-3xl border border-secondary/20 bg-surface/80 p-6 shadow-card backdrop-blur ${
              isRtl ? "text-right" : "text-left"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-secondary/20 opacity-80" />
            <div className="relative">
              <div
                className={`flex items-center gap-3 ${
                  isRtl ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-text">
                  {locale === "ar"
                    ? "\u0631\u0633\u0627\u0644\u062a\u0646\u0627"
                    : "Mission"}
                </h3>
              </div>
              <p className="mt-3 text-sm text-muted">{missionText}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div
          className={`relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-surface/80 to-primary/5 p-6 shadow-card backdrop-blur ${
            isRtl ? "text-right" : "text-left"
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/60 to-secondary/60" />
          <div
            className={`flex items-center gap-3 ${
              isRtl ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-semibold text-text">
              {locale === "ar" ? "\u0642\u064a\u0645\u0646\u0627" : "Values"}
            </h3>
          </div>
          <div
            className={`mt-4 flex flex-wrap gap-2 ${
              isRtl ? "justify-end" : "justify-start"
            }`}
          >
            {values.map((value) => (
              <span
                key={value}
                className="rounded-full border border-border/60 bg-bg/70 px-3 py-1 text-xs text-muted"
              >
                {value}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-surface/80 to-secondary/5 p-6 shadow-card backdrop-blur ${
            isRtl ? "text-right" : "text-left"
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondary/60 to-primary/60" />
          <div
            className={`flex items-center gap-3 ${
              isRtl ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
              <Flag className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-semibold text-text">
              {locale === "ar"
                ? "\u0627\u0647\u062f\u0627\u0641\u0646\u0627"
                : "Goals"}
            </h3>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {goals.map((goal) => (
              <div
                key={goal}
                className={`rounded-2xl border border-secondary/20 bg-secondary/10 px-3 py-3 text-xs text-secondary ${
                  isRtl ? "text-right" : "text-left"
                }`}
              >
                {goal}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileDownloadCard({
  locale,
  dir,
  files,
}: {
  locale: StaticTemplateProps["locale"];
  dir: StaticTemplateProps["dir"];
  files: StaticPageProfileFile[];
}) {
  const isRtl = dir === "rtl";
  const title =
    locale === "ar"
      ? "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u062a\u0639\u0631\u064a\u0641\u064a \u0644\u0644\u0645\u0624\u0633\u0633\u0629"
      : "Organization Profile";
  const downloadLabel =
    locale === "ar"
      ? "\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0644\u0641"
      : "Download Profile";

  return (
    <section className="mt-10" aria-label={title}>
      <div className="rounded-3xl border border-border/60 bg-surface/80 p-6 shadow-card backdrop-blur dark:border-border/20 dark:bg-surface/10">
        <div
          className={`flex flex-col gap-6 md:items-center md:justify-between ${
            isRtl ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          <div
            className={`flex items-center gap-4 ${
              isRtl ? "flex-row-reverse text-right" : "text-left"
            }`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-primary/80">
                PDF
              </p>
              <h2 className="text-xl font-semibold text-text">{title}</h2>
            </div>
          </div>

          <div
            className={`flex flex-wrap gap-3 ${
              isRtl ? "justify-end" : "justify-start"
            }`}
          >
            {files.map((file) => {
              const languageLabel =
                file.language === "ar"
                  ? locale === "ar"
                    ? "\u0627\u0644\u0639\u0631\u0628\u064a\u0629"
                    : "Arabic"
                  : locale === "ar"
                    ? "\u0627\u0644\u0627\u0646\u062c\u0644\u064a\u0632\u064a\u0629"
                    : "English";

              return (
                <Link
                  key={file.href}
                  href={file.href}
                  prefetch={false}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-xs font-semibold text-on-primary shadow-glow transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60"
                  aria-label={`${downloadLabel} (${languageLabel})`}
                >
                  {downloadLabel}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {files.map((file) => {
            const languageLabel =
              file.language === "ar"
                ? locale === "ar"
                  ? "\u0627\u0644\u0639\u0631\u0628\u064a\u0629"
                  : "Arabic"
                : locale === "ar"
                  ? "\u0627\u0644\u0627\u0646\u062c\u0644\u064a\u0632\u064a\u0629"
                  : "English";
            const fileLabel =
              file.language === "ar"
                ? locale === "ar"
                  ? "\u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629"
                  : "Arabic Version"
                : locale === "ar"
                  ? "\u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0627\u0646\u062c\u0644\u064a\u0632\u064a\u0629"
                  : "English Version";

            return (
              <div
                key={file.href}
                className="rounded-2xl border border-border/60 bg-bg/60 p-4 dark:border-border/20 dark:bg-bg/60"
              >
                <div
                  className={`flex items-center justify-between gap-3 ${
                    isRtl ? "flex-row-reverse text-right" : "text-left"
                  }`}
                >
                  <p className="text-sm font-semibold text-text">{fileLabel}</p>
                  <span className="text-xs text-muted">PDF</span>
                </div>
                <div
                  className={`mt-3 flex flex-wrap gap-2 ${
                    isRtl ? "justify-end" : "justify-start"
                  }`}
                >
                  <span className="rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-xs text-muted">
                    PDF
                  </span>
                  <span className="rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-xs text-muted">
                    {languageLabel}
                  </span>
                  {file.size ? (
                    <span className="rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-xs text-muted">
                      {file.size}
                    </span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StaticTemplateA({ content, dir, locale }: StaticTemplateProps) {
  const tocItems = content.sections
    .map((section, index) => {
      const heading = "heading" in section ? section.heading : undefined;
      if (!heading) return null;
      return {
        id: getSectionId(section, index),
        label: heading,
      };
    })
    .filter((item): item is { id: string; label: string } => Boolean(item));
  const eyebrow =
    locale === "ar"
      ? content.subtitle
        ? "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629"
        : "\u062a\u062d\u0631\u064a\u0631"
      : content.subtitle
        ? "Overview"
        : "Editorial";
  const tocLabel =
    locale === "ar" ? "\u0627\u0644\u0645\u062d\u062a\u0648\u0649" : "Contents";
  const heroImages = getHeroImages(content);
  const profileFiles = content.profileFiles?.length
    ? content.profileFiles
    : defaultProfileFiles;
  const showProfileCard = content.showProfileCard !== false;

  return (
    <section
      dir={dir}
      className="relative overflow-hidden bg-gradient-to-b from-bg via-surface to-bg py-24"
      aria-label={content.title}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 end-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 start-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <header className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_0.95fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-primary/80">
              {eyebrow}
            </p>
            <h1 className="section-heading text-4xl sm:text-5xl">
              {content.title}
            </h1>
            {content.subtitle && (
              <p className="section-subheading text-base">{content.subtitle}</p>
            )}
          </div>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/80 shadow-card dark:border-border/20 dark:bg-surface/10">
            <div className="relative aspect-[4/3]">
              <ImageCollage images={heroImages} title={content.title} />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
              <div className="hero-overlay absolute inset-0 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-surface/25 to-transparent dark:from-bg/80 dark:via-bg/25 dark:to-transparent" />
            </div>
          </div>
        </header>

        <IdentityCardsSection
          locale={locale}
          dir={dir}
          overview={content.subtitle}
          identity={content.identity}
        />
        {showProfileCard && profileFiles.length > 0 ? (
          <ProfileDownloadCard locale={locale} dir={dir} files={profileFiles} />
        ) : null}

        
      </div>
    </section>
  );
}
