"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { AboutContent } from "../src/lib/server/get-about";
import { cn } from "../lib/utils";
import { SectionHeading } from "./ui/section-heading";
import { SectionOrbs } from "./ui/section-orbs";

type HeroImage = { id: string; src: string; alt: string };



function RichText({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn(
        "prose prose-sm max-w-none text-text prose-headings:font-heading prose-p:leading-8 prose-p:text-[15px] prose-li:leading-8 prose-li:text-[15px] prose-strong:text-text prose-a:text-primary",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default function AboutShowcaseSection({
  content,
  locale,
}: {
  content: AboutContent;
  locale: "ar" | "en";
}) {
  const direction: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const isRtl = direction === "rtl";

  const about = content.identity.about;
  const galleryImages: HeroImage[] = about.images.map((img, idx) => ({
    id: `gallery-${idx + 1}`,
    src: img.src,
    alt: img.alt,
  }));
  const coverImage = content.cover
    ? { id: "cover", src: content.cover.src, alt: content.cover.alt }
    : null;

  const heroImage =
    coverImage ?? galleryImages[0] ?? { id: "fallback-hero", src: "/hero-bg.svg", alt: "" };
  const sideImage =
    galleryImages[1] ??
    galleryImages[0] ??
    coverImage ?? { id: "fallback-side", src: "/hero-bg.svg", alt: "" };

  const stackImages = useMemo(() => {
    const base = [heroImage, sideImage, ...galleryImages].filter(Boolean);
    return base.length ? base : [{ id: "fallback", src: "/hero-bg.svg", alt: "" }];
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

  const storyHtml = about.bodyHtml || "";
  const storyHeading = about.title || (locale === "ar" ? "من نحن" : "Who we are");
  const aboutFallback = about.description || content.subtitle || "";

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

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
  };

  return (
    <section
      id="about-showcase"
      className="relative bg-surface/50 py-14 sm:py-20"
      dir={direction}
    >
      <SectionOrbs />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6">
        <SectionHeading title={storyHeading} description={about.description} />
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
              isRtl ? "order-2 lg:order-1 text-right" : "order-2 lg:order-1 text-left"
            )}
          >
            {/* <SectionHeader title={storyHeading} desc={about.description} /> was here */}
            <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface/80 to-secondary/10 p-7 shadow-card ring-1 ring-primary/10 transition hover:-translate-y-1 hover:shadow-2xl">
              {storyHtml ? (
                <RichText html={storyHtml} />
              ) : (
                <p className="text-base leading-8 text-muted sm:text-lg">
                  {aboutFallback}
                </p>
              )}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className={cn("group relative", isRtl ? "order-1 lg:order-2" : "order-1 lg:order-2")}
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
                        setActiveIndex((current) => (current + 1) % stackImages.length)
                      }
                    >
                      <Image
                        src={img.src}
                        alt={img.alt || content.title}
                        fill
                        sizes="(min-width: 1024px) 520px, 92vw"
                        className={cn("object-cover transition duration-500", isTop && "group-hover:scale-[1.03]")}
                      />
                      {isTop ? (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      ) : null}
                    </motion.div>
                  );
                })}
              </div>
              <div className={cn("absolute top-4", isRtl ? "right-4" : "left-4")}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white/85 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {locale === "ar" ? "لحظات من عملنا" : "Moments from our work"}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

