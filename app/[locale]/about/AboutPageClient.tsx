"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { AboutContent } from "../../../src/lib/server/get-about";
import { withLocale } from "../../../lib/locale";
import { Breadcrumbs } from "../../../components/ui/breadcrumbs";
import AboutShowcaseSection from "../../../components/about-showcase-section";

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
        <div className="relative h-[65vh] min-h-[480px] w-full">
          <Image
            src={heroImage.src}
            alt={heroImage.alt || title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
          <div className="absolute inset-0 bg-brand-primary/20 mix-blend-multiply" />
        </div>

        <div className="absolute inset-0 z-10">
          <Container>
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className={cn(
                "flex h-[65vh] min-h-[480px] flex-col justify-end pb-12 sm:pb-16",
                isRtl ? "text-right items-start" : "text-left items-start",
              )}
            >
              <div className="mb-6">
                <Breadcrumbs
                  locale={locale}
                  items={[{ label: aboutCrumbLabel, href: `/${locale}/about` }]}
                  currentLabel={aboutCurrentLabel}
                />
              </div>
              <motion.div
                variants={fade}
                className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-primary backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-brand-secondary animate-pulse" />
                {locale === "ar" ? "نبذة عن المؤسسة" : "Institution overview"}
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-text sm:text-5xl lg:text-7xl"
              >
                {title}
              </motion.h1>

              {subtitle ? (
                <motion.p
                  variants={fadeUp}
                  className="mt-6 max-w-2xl text-lg leading- relaxed text-muted/90 sm:text-xl"
                >
                  {subtitle}
                </motion.p>
              ) : null}
            </motion.div>
          </Container>
        </div>
      </section>

      {/* Who we are */}
      <AboutShowcaseSection content={content} locale={locale} hideButton />

      {/* Vision / Mission */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 bg-surface/30" />
        {/* Decorative Orbs */}
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl" />
        <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-brand-secondary/10 blur-3xl" />

        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className={cn(isRtl ? "text-right" : "text-left")}
          >
            <header className="mb-12 text-center sm:mb-16">
              <h2 className="text-3xl font-extrabold tracking-tight text-text sm:text-5xl">
                {locale === "ar" ? "رؤيتنا ورسالتنا" : "Our Vision & Mission"}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
                {locale === "ar"
                  ? "نعمل برؤية واضحة ورسالة نبيلة لتمكين المجتمعات."
                  : "Empowering communities with a clear vision and noble mission."}
              </p>
            </header>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Vision Card */}
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "group relative overflow-hidden rounded-[2.5rem] border border-border/50 bg-white/60 p-10 shadow-lg backdrop-blur-xl transition-all hover:border-brand-primary/40 hover:shadow-2xl dark:bg-surface/40",
                  isRtl ? "text-right" : "text-left",
                )}
              >
                <div className="absolute inset-x-0 top-0 h-2 bg-brand-primary transition-all duration-300 group-hover:h-3" />
                <div
                  className={cn(
                    "mb-8 flex items-center gap-6",
                    isRtl ? "flex-row" : "flex-row",
                  )}
                >
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-brand-primary/10 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <IconImage
                      src={vision.icon?.src || "/images/problem/protection.svg"}
                      alt={vision.icon?.alt || vision.title}
                    />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary">
                      {vision.subtitle || (locale === "ar" ? "الرؤية" : "Vision")}
                    </h3>
                    <h4 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
                      {vision.title}
                    </h4>
                  </div>
                </div>
                <p className="text-lg leading-relaxed text-muted/90">
                  {vision.text || "—"}
                </p>
              </motion.div>

              {/* Mission Card */}
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "group relative overflow-hidden rounded-[2.5rem] border border-border/50 bg-white/60 p-10 shadow-lg backdrop-blur-xl transition-all hover:border-brand-secondary/40 hover:shadow-2xl dark:bg-surface/40",
                  isRtl ? "text-right" : "text-left",
                )}
              >
                <div className="absolute inset-x-0 top-0 h-2 bg-brand-secondary transition-all duration-300 group-hover:h-3" />
                <div
                  className={cn(
                    "mb-8 flex items-center gap-6",
                    isRtl ? "flex-row" : "flex-row",
                  )}
                >
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-brand-secondary/10 text-brand-secondary transition-colors group-hover:bg-brand-secondary group-hover:text-white">
                    <IconImage
                      src={mission.icon?.src || "/images/problem/education.svg"}
                      alt={mission.icon?.alt || mission.title}
                    />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-brand-secondary">
                      {mission.subtitle || (locale === "ar" ? "الرسالة" : "Mission")}
                    </h3>
                    <h4 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
                      {mission.title}
                    </h4>
                  </div>
                </div>
                <p className="text-lg leading-relaxed text-muted/90">
                  {mission.text || "—"}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Values system grid */}
      <section className="py-20 sm:py-32 bg-surface/20">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-text sm:text-5xl">
                {locale === "ar" ? "أسس وقيم عملنا" : "Our Core Values"}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
                {locale === "ar"
                  ? "المبادئ التي تقود كل قرار نتخذه وكل مشروع ننفذه."
                  : "The principles that drive every decision we make and every project we undertake."}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(values.length ? values : [{ title: "—", description: "" }])
                .slice(0, 9)
                .map((item, idx) => {
                  const isPrimary = idx % 2 === 0;
                  return (
                    <motion.div
                      key={`${item.title}-${idx}`}
                      variants={fadeUp}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "group relative overflow-hidden rounded-[2rem] border bg-white p-8 shadow-sm transition-all hover:shadow-xl dark:bg-surface/30",
                        isPrimary
                          ? "border-brand-primary/20 hover:border-brand-primary/50"
                          : "border-brand-secondary/20 hover:border-brand-secondary/50",
                      )}
                    >
                      <div
                        className={cn(
                          "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-5",
                          isPrimary ? "bg-brand-primary" : "bg-brand-secondary"
                        )}
                      />
                      
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <span
                          className={cn(
                            "mb-6 flex h-16 w-16 items-center justify-center rounded-3xl text-3xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3",
                            isPrimary 
                              ? "bg-brand-primary/10 text-brand-primary" 
                              : "bg-brand-secondary/10 text-brand-secondary",
                          )}
                        >
                          <IconImage
                            src={item.icon?.src || "/images/problem/health.svg"}
                            alt={item.icon?.alt || item.title}
                          />
                        </span>
                        
                        <div
                          className={cn(
                            "mb-3 text-xl font-bold text-text",
                            headingFontClass,
                          )}
                        >
                          {item.title || (locale === "ar" ? "قيمة" : "Value")}
                        </div>
                        <div className="text-base leading-relaxed text-muted/90">
                          {item.description || "—"}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Goals section */}
      <section className="relative overflow-hidden bg-brand-primary/5 py-20 sm:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="relative"
          >
            <header className="mb-12 text-center sm:mb-16">
              <h2 className="text-3xl font-extrabold tracking-tight text-text sm:text-5xl">
                {locale === "ar"
                  ? "أهداف واضحة وقابلة للقياس"
                  : "Focused, Measurable Objectives"}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
                {locale === "ar"
                  ? "نقاط تركيزنا لتحقيق التأثير المستدام."
                  : "Our focus areas to drive sustainable impact."}
              </p>
            </header>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Primary Goal */}
              <motion.div
                variants={fadeUp}
                className="relative overflow-hidden rounded-[2.5rem] border border-brand-primary/20 bg-brand-primary p-10 text-white shadow-xl lg:col-span-5"
              >
                <div className="absolute inset-x-0 top-0 h-2 bg-white/20" />
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
                
                <div
                  className={cn(
                    "relative z-10 flex flex-col gap-6",
                    isRtl ? "text-right" : "text-left",
                  )}
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-primary shadow-lg">
                    <IconImage
                      src={featuredGoal?.icon?.src || "/images/problem/protection.svg"}
                      alt={featuredGoal?.icon?.alt || featuredGoal?.title}
                    />
                  </span>
                  <div>
                    <div className="mb-2 text-sm font-bold uppercase tracking-wider text-white/80">
                      {locale === "ar" ? "الهدف المحوري" : "Primary Objective"}
                    </div>
                    <div className="text-3xl font-bold leading-tight sm:text-4xl">
                      {featuredGoal?.title ||
                        (locale === "ar" ? "الهدف الأهم" : "Featured goal")}
                    </div>
                  </div>
                  <p className="text-lg leading-relaxed text-white/90">
                    {featuredGoal?.description || "—"}
                  </p>
                </div>
              </motion.div>

              {/* Other Goals Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {(remainingGoals.length
                  ? remainingGoals
                  : [{ title: "", description: "—" }]
                )
                  .slice(0, 8)
                  .map((goal, idx) => (
                    <motion.div
                      key={`${goal.title}-${idx}`}
                      variants={fadeUp}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-white p-6 shadow-sm transition-all hover:border-brand-primary/30 hover:shadow-lg dark:bg-surface/50"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-bold text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                          0{idx + 2}
                        </span>
                      </div>
                      
                      <div>
                        <div
                          className={cn(
                            "mb-2 text-lg font-bold text-text",
                            headingFontClass,
                          )}
                        >
                          {goal.title ||
                            (locale === "ar"
                              ? `هدف رقم ${idx + 2}`
                              : `Goal ${idx + 2}`)}
                        </div>
                        <div className="text-sm leading-relaxed text-muted/90">
                          {goal.description || "—"}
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
