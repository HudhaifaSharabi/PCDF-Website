"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { useLanguage } from "./language-provider";
import { cn } from "../lib/utils";
import { isExternalHref, withLocale } from "../lib/locale";
import { loadGsap } from "../lib/gsap";

import type { HeroSlide } from "../src/lib/server/get-homepage";

export function SliderHero({ slides = [] }: { slides?: HeroSlide[] }) {
  const { direction, language: locale } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Cinematic Entrance GSAP Animation
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap || !sectionRef.current) return;
      
      const bgs = bgWrapRef.current?.querySelectorAll('.hero-bg-img');
      const content = contentRef.current;
      
      // Initial states
      if (bgs) gsap.set(bgs, { scale: 1.15 });
      if (content) gsap.set(content, { opacity: 0, y: 50, filter: 'blur(16px)' });
      
      ctx = gsap.context(() => {
        const tl = gsap.timeline();
        if (bgs) {
          tl.to(bgs, { scale: 1, duration: 2.5, ease: 'power2.out' }, 0);
        }
        if (content) {
          tl.to(content, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.4);
        }
      }, sectionRef);
    };
    run();
    return () => { cancelled = true; ctx?.revert(); };
  }, []);

  // Optional: Auto slide every 5 seconds
  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (!slides || slides.length === 0) return null;

  const slide = slides[activeSlide];

  return (
    <section ref={sectionRef} dir={direction} className="relative flex h-[100dvh] min-h-[600px] w-full items-center overflow-hidden bg-black text-white">
      {/* Background Images — all stacked, opacity transition only, no unmounting */}
      <div ref={bgWrapRef} className="absolute inset-0 z-0 h-full w-full">
        {slides.map((s, idx) => {
          const imgUrl = s.image_url?.startsWith("/") ? `https://admin.pcfyemen.org${s.image_url}` : s.image_url || "/hero-bg.svg";
          return (
            <div
              key={s.id || idx}
              className="absolute inset-0 z-0 transition-opacity duration-[900ms] ease-in-out"
              style={{ opacity: activeSlide === idx ? 1 : 0 }}
            >
              {/* Desktop Image */}
              <Image
                src={imgUrl}
                alt={s.title || "Hero Slide"}
                fill
                priority={idx === 0}
                className="hidden object-cover md:block hero-bg-img"
              />
              {/* Mobile Image */}
              <Image
                src={imgUrl}
                alt={s.title || "Hero Slide"}
                fill
                priority={idx === 0}
                className="object-cover md:hidden hero-bg-img"
              />
              {/* Gradients for readability */}
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
            </div>
          );
        })}
      </div>

      <div className="relative z-10 mx-auto w-full h-full flex flex-col justify-end pb-12 sm:pb-16 md:pb-24">
        {/* Content Area */}
        <div ref={contentRef} className="w-full max-w-7xl mx-auto px-6 mt-auto">
          <div className="w-full max-w-3xl space-y-4 md:space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-4 md:space-y-6 min-h-[200px] md:min-h-[220px]"
              >
                <h1 className="text-2xl font-bold leading-snug sm:text-4xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
                  {slide.subtitle}
                </p>
                <div>
                  {slide.button_text && slide.button_link && (
                    <Button 
                      href={isExternalHref(slide.button_link) ? slide.button_link : withLocale(locale, slide.button_link)} 
                      className="!bg-brand-primary !text-white hover:!bg-brand-primary/90 hover:!scale-105 rounded-full px-8 py-3 text-base md:text-lg font-medium shadow-lg shadow-brand-primary/30 transition-all duration-300"
                    >
                      {slide.button_text}
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Steps Pagination indicator */}
            <div className="pt-6 md:pt-10 flex flex-row flex-nowrap gap-2 md:gap-6 w-full overflow-hidden">
              {slides.map((s, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={s.id || idx}
                    onClick={() => setActiveSlide(idx)}
                    className={cn(
                      "group relative flex-1 flex flex-col items-start gap-1 md:gap-2 text-start transition-all duration-300",
                      isActive ? "opacity-100" : "opacity-40 hover:opacity-100"
                    )}
                  >
                    <span className="flex items-center gap-2 mb-1 w-full">
                      <span className="text-[10px] md:text-xs font-medium tracking-wide truncate w-full">
                        {s.title}
                      </span>
                    </span>
                    {/* Progress bar line */}
                    <span className="block h-[2px] w-full bg-white/20 rounded-full overflow-hidden relative">
                      {isActive && (
                        <motion.span
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 5, ease: "linear" }}
                          className="absolute start-0 top-0 h-full bg-white"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
