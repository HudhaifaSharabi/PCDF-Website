"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { AboutContent } from "../src/lib/server/get-about";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";
import { withLocale } from "../lib/locale";
import { BrainSvg } from "./ui/brain-svg";

function RichText({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn(
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default function AboutShowcaseSection({
  content,
  locale,
  hideButton,
}: {
  content: AboutContent;
  locale: "ar" | "en";
  hideButton?: boolean;
}) {
  const direction: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const isRtl = direction === "rtl";

  const about = content.identity?.about || ({} as any);
  const galleryImages = (about.images || []).map((img: any, idx: number) => ({
    id: `gallery-${idx + 1}`,
    src: img.src,
    alt: img.alt,
  }));
  const coverImage = content.cover
    ? { id: "cover", src: content.cover.src, alt: content.cover.alt }
    : null;

  const heroImage = coverImage ?? galleryImages[0] ?? { id: "fallback-hero", src: "/yemen-young-girls-hero.jpg", alt: "" };
  const sideImage = galleryImages[1] ?? galleryImages[0] ?? coverImage ?? { id: "fallback-side", src: "/pcf-human-stories.jpg", alt: "" };

  const stackImages = useMemo(() => {
    const base = [heroImage, sideImage, ...galleryImages].filter(Boolean);
    return base.length ? base : [{ id: "fallback", src: "/yemen-young-girls-hero.jpg", alt: "" }];
  }, [heroImage, sideImage, galleryImages]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteractionTick, setUserInteractionTick] = useState(0);

  const stackOrder = useMemo(() => {
    const len = stackImages.length;
    if (!len) return [];
    return Array.from({ length: Math.min(len, 4) }, (_, idx) => {
      const index = (activeIndex + idx) % len;
      return stackImages[index];
    });
  }, [stackImages, activeIndex]);

  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  // Auto-slide effect that resets when user interacts
  useEffect(() => {
    if (reduce || stackImages.length < 2) return;
    
    let timeoutId: NodeJS.Timeout;
    
    const startTimer = () => {
      timeoutId = setTimeout(() => {
        setActiveIndex((current) => (current + 1) % stackImages.length);
        // We don't increment userInteractionTick here, so the next render 
        // will simply clear and restart the same timeout naturally 
        // because activeIndex isn't in the dependency array (to avoid double-firing if we manually click).
        // Wait, if activeIndex is not in the dep array, the timeout only runs once unless we make it recursive.
      }, 4500);
    };

    // Recursive timeout
    const loop = () => {
        timeoutId = setTimeout(() => {
            setActiveIndex((current) => (current + 1) % stackImages.length);
            loop(); // Schedule next
        }, 4500);
    };
    
    loop();

    // Whenever user interacts, this effect re-runs, clearing the old timeout and starting a fresh loop
    return () => clearTimeout(timeoutId);
  }, [reduce, stackImages.length, userInteractionTick]);

  const storyHtml = about.bodyHtml || "";
  const storyHeading = about.title || (locale === "ar" ? "عن المؤسسة" : "About Us");
  const aboutFallback = about.description || content.subtitle || "";

  return (
    <section
      id="about-showcase"
      className="relative overflow-hidden bg-brand-primary py-16 sm:py-24 lg:py-32"
      dir={direction}
    >
      <BrainSvg 
        className={cn(
          "pointer-events-none absolute top-1/2 w-[220px] -translate-y-1/2 opacity-30 lg:w-[380px]",
          locale === "en" ? "-right-16 lg:-right-20" : "-end-16 lg:-end-20"
        )}
        flipHorizontal={locale === "en"}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 flex flex-col items-start text-white lg:order-1"
          >
            <h2 className="mb-6 font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl drop-shadow-sm">
              {storyHeading}
            </h2>

            <div className="mb-10 w-full text-base leading-relaxed text-white/95 sm:text-lg sm:leading-loose">
              {storyHtml ? (
                <RichText html={storyHtml} />
              ) : (
                <p className="leading-8">{aboutFallback}</p>
              )}
            </div>

            {!hideButton && (
              <Button
                href={withLocale(locale, "/about")}
                className="!bg-brand-secondary !text-white hover:!bg-brand-secondary/90 border-transparent px-10 py-3.5 text-base font-bold tracking-wide shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
              >
                {locale === "ar" ? "اقرأ المزيد" : "Read More"}
              </Button>
            )}
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative order-1 lg:order-2"
          >
            {/* White frame wrapper matching the design, but with the sliding stack */}
            <div className="relative overflow-hidden rounded-[3rem] border-4 border-white/90 p-4 sm:p-5 backdrop-blur-sm shadow-2xl bg-white/5">
              <div className="relative aspect-[4/3] w-full rounded-[2.5rem]">
                {stackOrder.map((img, idx) => {
                  const rotations = [0, -4, 3, -2];
                  const offsets = [0, 8, -6, 4];
                  const scales = [1, 0.97, 0.94, 0.91];
                  const zIndex = stackOrder.length - idx;
                  const isTop = idx === 0;

                  return (
                    <motion.div
                      key={img.id}
                      className="absolute inset-0 cursor-pointer overflow-hidden rounded-[2.5rem] border border-border/20 bg-transparent shadow-none"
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
                      transition={{ duration: 0.5, ease }}
                      whileHover={
                        reduce || !isTop
                          ? undefined
                          : { y: -5, rotate: isRtl ? -1 : 1, scale: 1.02 }
                      }
                      onClick={() => {
                        setActiveIndex((current) => (current + 1) % stackImages.length);
                        setUserInteractionTick((tick) => tick + 1); // This forces the timer effect to reset entirely
                      }}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt || content.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 92vw"
                        className={cn("object-cover transition duration-500", isTop && "group-hover:scale-105")}
                      />
                      {isTop ? (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                      ) : null}
                    </motion.div>
                  );
                })}
              </div>
              
              {/* Badge Overlay */}
              <div className={cn("absolute top-8 z-20", isRtl ? "right-8" : "left-8")}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur-md shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-brand-primary" />
                  {locale === "ar" ? "لحظات من عملنا" : "Moments from our work"}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
