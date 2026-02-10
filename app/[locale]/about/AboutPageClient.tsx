"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { AboutContent } from "../../../src/lib/server/get-about";
import { withLocale } from "../../../lib/locale";
import { Breadcrumbs } from "../../../components/ui/breadcrumbs";

type HeroImage = { id: string; src: string; alt: string };

type AboutPageClientProps = {
  content: AboutContent;
  locale: "ar" | "en";
};

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6">{children}</div>;
}

function RichText({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn(
        "prose prose-sm max-w-none text-text prose-headings:font-heading prose-p:leading-8 prose-p:text-[15px] prose-li:leading-8 prose-li:text-[15px] prose-strong:text-text prose-a:text-primary",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function SectionHeader({
  title,
  desc,
  align = "start",
}: {
  title: string;
  desc?: string;
  align?: "start" | "center";
}) {
  return (
    <header
      className={cn("mb-8 sm:mb-10", align === "center" && "text-center")}
    >
      <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      {desc ? (
        <p
          className={cn(
            "mt-3 max-w-3xl text-base leading-8 text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {desc}
        </p>
      ) : null}
    </header>
  );
}

function IconImage({ src, alt }: { src?: string; alt?: string }) {
  if (!src) return null;
  return (
    <span className="relative h-5 w-5">
      <Image src={src} alt={alt || ""} fill className="object-contain" />
    </span>
  );
}

export default function AboutPageClient({
  content,
  locale,
}: AboutPageClientProps) {
  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const isRtl = dir === "rtl";
  const bodyFontClass = locale === "ar" ? "font-body-ar" : "font-body-en";
  const headingFontClass = "font-heading";
  const title = content.title;
  const subtitle = content.subtitle ?? "";

  const identity = content.identity;
  const values = identity.values ?? [];
  const goals = identity.goals ?? [];

  const about = identity.about;
  const galleryImages: HeroImage[] = about.images.map((img, idx) => ({
    id: `gallery-${idx + 1}`,
    src: img.src,
    alt: img.alt,
  }));
  const coverImage = content.cover
    ? { id: "cover", src: content.cover.src, alt: content.cover.alt }
    : null;

  const heroImage = coverImage ??
    galleryImages[0] ?? { id: "fallback-hero", src: "/hero-bg.svg", alt: "" };
  const sideImage = galleryImages[1] ??
    galleryImages[0] ??
    coverImage ?? { id: "fallback-side", src: "/hero-bg.svg", alt: "" };

  const stackImages = useMemo(() => {
    const base = [heroImage, sideImage, ...galleryImages].filter(Boolean);
    return base.length
      ? base
      : [{ id: "fallback", src: "/hero-bg.svg", alt: "" }];
  }, [heroImage, sideImage, galleryImages]);

  const [activeIndex, setActiveIndex] = useState(0);

  const stackOrder = useMemo(() => {
    const len = stackImages.length;
    if (!len) return [];
    return Array.from({ length: Math.min(len, 4) }, (_, idx) => {
      const index = (activeIndex + idx) % len;
      return stackImages[index];
    });
  }, [stackImages, activeIndex]);

  const storyHeading =
    about.title || (locale === "ar" ? "من نحن" : "Who we are");
  const storyHtml = about.bodyHtml;
  const aboutFallback = about.description || subtitle;

  const vision = identity.vision;
  const mission = identity.mission;

  const featuredGoal = goals[0];
  const remainingGoals = goals.slice(1, 9);

  const links = {
    contactHref: withLocale(locale, "/contact"),
    servicesHref: withLocale(locale, "/services"),
    homeHref: withLocale(locale, "/"),
  };

  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  useEffect(() => {
    if (reduce || stackImages.length < 2) return;
    const id = setInterval(() => {
      setActiveIndex((current) => (current + 1) % stackImages.length);
    }, 4500);
    return () => clearInterval(id);
  }, [reduce, stackImages.length]);

  const fadeUp = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
  };

  const fade = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6, ease } },
  };

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
  };

  const arrow = isRtl ? (
    <span className="ms-2 inline-flex h-4 w-4 items-center justify-center">
      &larr;
    </span>
  ) : (
    <span className="ms-2 inline-flex h-4 w-4 items-center justify-center">
      &rarr;
    </span>
  );
  const aboutCrumbLabel = locale === "ar" ? "عن المؤسسة" : "About";
  const aboutCurrentLabel = locale === "ar" ? "من نحن" : "Who we are";

  return (
    <main
      dir={dir}
      data-locale={locale}
      className={cn("bg-bg text-text", bodyFontClass)}
    >
      {/* HERO: heavy visual */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="relative h-[72vh] min-h-[520px] w-full">
          <Image
            src={heroImage.src}
            alt={heroImage.alt || title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-bg/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgb(var(--color-primary-rgb)/0.35)_0%,transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgb(var(--color-secondary-rgb)/0.25)_0%,transparent_60%)]" />
        </div>

        <div className="absolute inset-0">
          <Container>
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className={cn(
                "flex h-[72vh] min-h-[520px] flex-col justify-end pb-10 sm:pb-14",
                isRtl ? "text-right" : "text-left",
              )}
            >
              <div className="mb-4">
                <Breadcrumbs
                  locale={locale}
                  items={[{ label: aboutCrumbLabel, href: `/${locale}/about` }]}
                  currentLabel={aboutCurrentLabel}
                />
              </div>
              <motion.div
                variants={fade}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur"
              >
                <span className="h-2 w-2 rounded-full bg-primary" />
                {locale === "ar" ? "نبذة عن المؤسسة" : "Institution overview"}
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              >
                {title}
              </motion.h1>

              {subtitle ? (
                <motion.p
                  variants={fadeUp}
                  className="mt-4 max-w-2xl text-base leading-8 text-white/80 sm:text-lg"
                >
                  {subtitle}
                </motion.p>
              ) : null}

              <motion.div
                variants={fadeUp}
                className={cn(
                  "mt-7 flex flex-wrap items-center gap-3",
                  isRtl ? "justify-end" : "justify-start",
                )}
              ></motion.div>
            </motion.div>
          </Container>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-surface/40 py-14 sm:py-20">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid gap-8 lg:grid-cols-2 lg:items-center"
          >
            <motion.div
              variants={fadeUp}
              className={cn(
                isRtl
                  ? "order-2 lg:order-1 text-right"
                  : "order-2 lg:order-1 text-left",
              )}
            >
              <SectionHeader title={storyHeading} desc={about.description} />
              <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface/80 to-secondary/10 p-7 shadow-card ring-1 ring-primary/10 transition hover:-translate-y-1 hover:shadow-2xl">
                {storyHtml ? (
                  <RichText html={storyHtml} className={bodyFontClass} />
                ) : (
                  <p className="text-base leading-8 text-muted sm:text-lg">
                    {aboutFallback}
                  </p>
                )}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className={cn(
                "group relative",
                isRtl ? "order-1 lg:order-2" : "order-1 lg:order-2",
              )}
            >
              <div className="relative">
                <div className="relative aspect-[16/12] w-full">
                  {stackOrder.map((img, idx) => {
                    const rotations = [0, -5, 4, -3];
                    const offsets = [0, 10, -8, 6];
                    const scales = [1, 0.98, 0.96, 0.94];
                    const zIndex = stackOrder.length - idx;
                    const isTop = idx === 0;

                    return (
                      <motion.div
                        key={img.id}
                        className="absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border border-border/60 bg-transparent shadow-none"
                        style={{ zIndex }}
                        animate={
                          reduce
                            ? undefined
                            : {
                                rotate: rotations[idx] ?? 0,
                                y: offsets[idx] ?? 0,
                                scale: scales[idx] ?? 1,
                              }
                        }
                        transition={{ duration: 0.4, ease }}
                        whileHover={
                          reduce || !isTop
                            ? undefined
                            : { y: -8, rotate: isRtl ? -1 : 1 }
                        }
                        onClick={() =>
                          setActiveIndex(
                            (current) => (current + 1) % stackImages.length,
                          )
                        }
                      >
                        <Image
                          src={img.src}
                          alt={img.alt || title}
                          fill
                          sizes="(min-width: 1024px) 520px, 92vw"
                          className={cn(
                            "object-cover transition duration-500",
                            isTop && "group-hover:scale-[1.03]",
                          )}
                        />
                        {isTop ? (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                        ) : null}
                      </motion.div>
                    );
                  })}
                </div>
                <div
                  className={cn("absolute top-4", isRtl ? "right-4" : "left-4")}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white/85 backdrop-blur">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {locale === "ar" ? "هوية مؤسسية" : "Institutional"}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Vision / Mission */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgb(var(--color-primary-rgb)/0.22)_0%,transparent_55%),radial-gradient(circle_at_85%_20%,rgb(var(--color-secondary-rgb)/0.22)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-surface/60 to-bg" />

        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className={cn(isRtl ? "text-right" : "text-left")}
          >
            <header className="mb-8 p-5 text-text sm:mb-10 sm:p-6">
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-text drop-shadow-sm sm:text-4xl">
                {locale === "ar" ? "الرؤية والرسالة" : "Vision & Mission"}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-text drop-shadow-sm">
                {locale === "ar"
                  ? "قسم واضح بنصوص مقروءة ولمسات براند."
                  : "Clear copy with brand-led accents."}
              </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "relative overflow-hidden rounded-[28px] border border-primary/30 bg-white p-7 shadow-[0_20px_60px_rgba(15,23,42,0.12)] transition hover:shadow-[0_25px_70px_rgba(15,23,42,0.18)]",
                  isRtl ? "text-right" : "text-left",
                )}
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary to-secondary" />
                <div
                  className={cn(
                    "flex items-center gap-4",
                    isRtl
                      ? "flex-row-reverse justify-end text-right"
                      : "flex-row",
                  )}
                >
                  <div className={cn(isRtl ? "text-right" : "text-left")}>
                    <div className="text-xl font-bold text-text">
                      {vision.title}
                    </div>
                    <div className="text-sm font-semibold text-primary">
                      {vision.subtitle}
                    </div>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-on-primary shadow-card">
                    <IconImage
                      src={vision.icon?.src}
                      alt={vision.icon?.alt || vision.title}
                    />
                  </span>
                </div>
                <p className="mt-5 text-base leading-8 text-text/80 sm:text-lg">
                  {vision.text || "—"}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "relative overflow-hidden rounded-[28px] border border-secondary/30 bg-white p-7 shadow-[0_20px_60px_rgba(15,23,42,0.12)] transition hover:shadow-[0_25px_70px_rgba(15,23,42,0.18)]",
                  isRtl ? "text-right" : "text-left",
                )}
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-secondary to-primary" />
                <div
                  className={cn(
                    "flex items-center gap-4",
                    isRtl
                      ? "flex-row-reverse justify-end text-right"
                      : "flex-row",
                  )}
                >
                  <div className={cn(isRtl ? "text-right" : "text-left")}>
                    <div className="text-xl font-bold text-text">
                      {mission.title}
                    </div>
                    <div className="text-sm font-semibold text-secondary">
                      {mission.subtitle}
                    </div>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-on-primary shadow-card">
                    <IconImage
                      src={mission.icon?.src}
                      alt={mission.icon?.alt || mission.title}
                    />
                  </span>
                </div>
                <p className="mt-5 text-base leading-8 text-text/80 sm:text-lg">
                  {mission.text || "—"}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Values system grid */}
      <section className="py-14 sm:py-20">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <SectionHeader
              title={locale === "ar" ? "القيم" : "Values"}
              desc={
                locale === "ar"
                  ? "مبادئ تشغيل — ليست شعارات."
                  : "Operating principles — not slogans."
              }
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(values.length ? values : [{ title: "—", description: "" }])
                .slice(0, 9)
                .map((item, idx) => (
                  <motion.div
                    key={`${item.title}-${idx}`}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      "relative overflow-hidden rounded-3xl border bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]",
                      idx % 2 === 0
                        ? "border-primary/30 ring-1 ring-primary/10"
                        : "border-secondary/30 ring-1 ring-secondary/10",
                    )}
                  >
                    <div
                      className={cn(
                        "absolute inset-x-0 top-0 h-1.5",
                        idx % 2 === 0
                          ? "bg-gradient-to-r from-primary to-secondary"
                          : "bg-gradient-to-r from-secondary to-primary",
                      )}
                    />
                    <div
                      className={cn(
                        "flex items-start gap-3",
                        isRtl ? "flex-row" : "flex-row",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl text-on-primary shadow-card",
                          idx % 2 === 0 ? "bg-primary" : "bg-secondary",
                        )}
                      >
                        <IconImage
                          src={item.icon?.src}
                          alt={item.icon?.alt || item.title}
                        />
                      </span>
                      <div>
                        <div
                          className={cn(
                            "text-sm font-semibold text-text",
                            headingFontClass,
                          )}
                        >
                          {item.title || (locale === "ar" ? "قيمة" : "Value")}
                        </div>
                        <div className="mt-2 text-sm leading-7 text-muted">
                          {item.description || "—"}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Goals section */}
      <section className="relative overflow-hidden bg-surface/40 py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgb(var(--color-primary-rgb)/0.18)_0%,transparent_55%),radial-gradient(circle_at_85%_30%,rgb(var(--color-secondary-rgb)/0.18)_0%,transparent_60%)]" />
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="relative"
          >
            <header className="mb-8 sm:mb-10">
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                {locale === "ar"
                  ? "أهداف واضحة وقابلة للقياس"
                  : "Focused, measurable objectives"}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-text/70">
                {locale === "ar"
                  ? "تصميم جديد يبرز الهدف الأكبر ويعرض باقي الأهداف كبطاقات دقيقة وسهلة القراءة."
                  : "A fresh layout that highlights the primary objective and presents the rest as compact, readable cards."}
              </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <motion.div
                variants={fadeUp}
                className="relative overflow-hidden rounded-[32px] border border-primary/30 bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.12)]"
              >
                <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-primary to-secondary" />
                <div
                  className={cn(
                    "flex items-center gap-4",
                    isRtl ? "flex-row" : "flex-row",
                  )}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-on-primary shadow-card">
                    <IconImage
                      src={featuredGoal?.icon?.src}
                      alt={featuredGoal?.icon?.alt || featuredGoal?.title}
                    />
                  </span>
                  <div className={cn(isRtl ? "text-right" : "text-left")}>
                    <div className="text-sm font-semibold text-primary">
                      {locale === "ar" ? "هدف محوري" : "Primary objective"}
                    </div>
                    <div className="text-2xl font-bold text-text">
                      {featuredGoal?.title ||
                        (locale === "ar" ? "الهدف الأهم" : "Featured goal")}
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-base leading-8 text-text/80 sm:text-lg">
                  {featuredGoal?.description || "—"}
                </p>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2">
                {(remainingGoals.length
                  ? remainingGoals
                  : [{ title: "", description: "—" }]
                )
                  .slice(0, 8)
                  .map((goal, idx) => (
                    <motion.div
                      key={`${goal.title}-${idx}`}
                      variants={fadeUp}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "relative overflow-hidden rounded-2xl border bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]",
                        idx % 2 === 0
                          ? "border-primary/25 ring-1 ring-primary/10"
                          : "border-secondary/25 ring-1 ring-secondary/10",
                      )}
                    >
                      <div
                        className={cn(
                          "absolute inset-x-0 top-0 h-1",
                          idx % 2 === 0
                            ? "bg-gradient-to-r from-primary to-secondary"
                            : "bg-gradient-to-r from-secondary to-primary",
                        )}
                      />
                      <div
                        className={cn(
                          "flex items-start gap-3",
                          isRtl ? "flex-row-reverse" : "flex-row",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-on-primary shadow-card",
                            idx % 2 === 0 ? "bg-primary" : "bg-secondary",
                          )}
                        >
                          {idx + 2}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={cn(
                              "text-sm font-semibold text-text",
                              headingFontClass,
                            )}
                          >
                            {goal.title ||
                              (locale === "ar"
                                ? `هدف رقم ${idx + 2}`
                                : `Goal ${idx + 2}`)}
                          </div>
                          <div className="mt-1 text-sm leading-6 text-text/70">
                            {goal.description || "—"}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
