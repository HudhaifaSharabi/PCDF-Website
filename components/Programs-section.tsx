"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import {
  Compass,
  BookOpen,
  Shield,
  HeartHandshake,
  Lightbulb,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
import Image from "next/image";
import { cn } from "../lib/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Keyboard,
  Navigation,
  EffectCoverflow
} from "swiper/modules";
import { loadGsap } from "../lib/gsap";
import type { ProgramsSection as ProgramsSectionType } from "../src/lib/server/get-homepage";
import { DynamicIcon } from "./dynamic-icon";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

// Custom icon representing the two children seen in the design
const ChildrenIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Boy head */}
    <circle cx="24" cy="22" r="8" />
    <path d="M20 14h8" />
    <path d="M24 14v-4" />
    {/* Girl head */}
    <circle cx="44" cy="22" r="8" />
    {/* Girl pigtails */}
    <path d="M51 22c2-2 4 0 4 3" />
    <path d="M37 22c-2-2-4 0-4 3" />
    {/* Boy body */}
    <path d="M12 48c0-8 6-15 14-15s14 7 14 15" />
    {/* Girl body */}
    <path d="M30 48c0-8 6-15 14-15s14 7 14 15" />
    {/* Smiles */}
    <path d="M21 24s1.5 1.5 4 0" />
    <path d="M41 24s1.5 1.5 4 0" />
    {/* Eyes */}
    <circle cx="21" cy="20" r="1" fill="currentColor" />
    <circle cx="27" cy="20" r="1" fill="currentColor" />
    <circle cx="41" cy="20" r="1" fill="currentColor" />
    <circle cx="47" cy="20" r="1" fill="currentColor" />
  </svg>
);

export function ProgramsSection({ data }: { data?: ProgramsSectionType }) {
  const { language, direction } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingEl = useRef<HTMLDivElement | null>(null);
  const swiperWrap = useRef<HTMLDivElement | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ── Dramatic GSAP entrance ────────────────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      const heading = headingEl.current;
      const swiper = swiperWrap.current;

      // Set initial states
      if (heading) gsap.set(heading, { opacity: 0, y: -60, scale: 0.85, filter: 'blur(12px)' });
      if (swiper) gsap.set(swiper, { opacity: 0, y: 120, scale: 0.88, rotateX: 15 });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 75%', once: true },
        });

        if (heading) {
          tl.to(heading, {
            opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
            duration: 0.9, ease: 'power4.out',
          }, 0);
        }

        if (swiper) {
          tl.to(swiper, {
            opacity: 1, y: 0, scale: 1, rotateX: 0,
            duration: 1.1, ease: 'expo.out',
          }, 0.15);
        }
      }, section);
    };

    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      void run();
    }, { rootMargin: '80px' });
    obs.observe(section);

    return () => { cancelled = true; obs.disconnect(); ctx?.revert(); };
  }, []);

  if (!data || !data.programs || data.programs.length === 0) return null;

  const steps = data.programs;

  return (
    <section
      id="plan"
      ref={sectionRef}
      dir={direction}
      className="relative bg-surface/50"
    >
      <div className="relative z-20 mx-auto max-w-[1400px] w-full flex flex-col items-center px-6 pt-20 ">
        {/* Custom Header matching the screenshot */}
        <div ref={headingEl} className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center mb-8 sm:mb-12">
          <div className="flex items-center gap-6">
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
            <h2 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
              {data.title || (language === "ar" ? "البرامج" : "Programes")}
            </h2>
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
          </div>
        </div>

        <div className="w-full -mt-4 sm:-mt-8 pb-2" style={{ perspective: '1000px' }}>
          <div ref={(el) => { (containerRef as any).current = el; (swiperWrap as any).current = el; }} className="w-full relative">
          {isMounted && (
            <Swiper
              grabCursor={true}
              centeredSlides={true}
              speed={400}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1.5, spaceBetween: 12 },
                1024: { slidesPerView: 3, spaceBetween: -280 },
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              loop={true}
              keyboard={{ enabled: true }}
              navigation={{
                nextEl: '.plan-next',
                prevEl: '.plan-prev',
              }}
              modules={[Autoplay, Keyboard, Navigation]}
              className="w-full"
              dir={direction}
            >
              {(steps.length <= 3 ? [...steps, ...steps] : steps).map((step, index) => {
                return (
                  <SwiperSlide
                    key={index}
                    className="opacity-0 invisible [&.swiper-slide-active]:opacity-100 [&.swiper-slide-active]:visible [&.swiper-slide-prev]:opacity-100 [&.swiper-slide-prev]:visible [&.swiper-slide-next]:opacity-100 [&.swiper-slide-next]:visible [&.swiper-slide-active]:!z-30 [&.swiper-slide-prev]:!z-10 [&.swiper-slide-next]:!z-10 !z-0 flex justify-center transition-all duration-300"
                  >
                    {({ isActive }: { isActive: boolean }) => (
                      <div
                        className="w-full flex justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                        style={{
                          transform: isActive ? 'scale(0.81)' : 'scale(0.729)',
                        }}
                      >
                        <article
                          className={cn(
                            "group relative flex aspect-square w-full mx-auto flex-col overflow-hidden rounded-[2.5rem] bg-surface transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-4 hover:shadow-[0_24px_64px_var(--color-brand-primary,rgba(23,163,221,0.4))]",
                            isActive
                              ? "ring-[4px] ring-brand-primary/30 hover:ring-brand-primary/60"
                              : "shadow-xl border border-transparent hover:border-brand-primary/30",
                          )}
                        >
                          {/* Background Image */}
                          {(() => {
                            const bgImages = ["/7-2.JPG", "/90.JPG", "/A7M00471.jpg"];
                            const fallbackBg = bgImages[index % bgImages.length];
                            
                            let bgSrc = fallbackBg;
                            if (step.image) {
                              bgSrc = step.image.startsWith("/") ? `https://admin.pcfyemen.org${step.image}` : step.image;
                            } else if (step.icon_or_image && (step.icon_or_image.includes("/") || step.icon_or_image.includes("."))) {
                              bgSrc = step.icon_or_image.startsWith("/") ? `https://admin.pcfyemen.org${step.icon_or_image}` : step.icon_or_image;
                            }
                            
                            return (
                              <Image
                                src={bgSrc}
                                alt={step.title || ""}
                                fill
                                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                className={cn(
                                  "object-cover transition-transform duration-700",
                                  isActive
                                    ? "scale-105 group-hover:scale-110"
                                    : "scale-100 group-hover:scale-105",
                                )}
                              />
                            );
                          })()}

                          {/* Dark Overlay exactly like the first image */}
                          <div
                            className={cn(
                              "absolute inset-0 transition-colors duration-500",
                              isActive
                                ? "bg-black/30 group-hover:bg-black/10 mix-blend-multiply"
                                : "bg-black/60 group-hover:bg-black/40 mix-blend-multiply",
                            )}
                          />

                          {/* Content Container */}
                          <div className="relative z-10 flex h-full flex-col p-6 items-center">
                            {/* Floating Icon Circle Top */}
                            <div
                              className="mt-6 flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_8px_40px_rgba(23,163,221,0.4)]"
                            >
                              <DynamicIcon
                                nameOrUrl={step.icon_or_image}
                                className="h-16 w-16 text-[#17A3DD] transition-all duration-500 group-hover:scale-110"
                              />
                            </div>

                            {/* Title Absolute Center */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 mt-8">
                              <h3
                                className="text-3xl font-bold leading-tight text-white drop-shadow-lg transition-all duration-500 lg:text-4xl text-center group-hover:-translate-y-2 group-hover:text-cyan-100"
                              >
                                {step.title}
                              </h3>
                            </div>
                          </div>
                        </article>
                      </div>
                    )}
                  </SwiperSlide>
                );
              })}
            </Swiper>
          )}

            {/* Custom Navigation */}
            {isMounted && (
              <>
                <button 
                  className={cn(
                    "plan-prev absolute top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/90 backdrop-blur-md dark:bg-surface/90 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-200 dark:border-slate-800 text-brand-primary transition-all duration-300 hover:scale-110 hover:bg-brand-primary hover:text-white hover:border-brand-primary hover:shadow-[0_8px_30px_rgba(23,163,221,0.4)] focus:outline-none group",
                    direction === 'rtl' ? 'right-2 sm:right-6 lg:right-12' : 'left-2 sm:left-6 lg:left-12'
                  )}
                  aria-label="Previous slide"
                >
                  {direction === 'rtl' ? <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" strokeWidth={2} /> : <ArrowLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" strokeWidth={2} />}
                </button>

                <button 
                  className={cn(
                    "plan-next absolute top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/90 backdrop-blur-md dark:bg-surface/90 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-200 dark:border-slate-800 text-brand-primary transition-all duration-300 hover:scale-110 hover:bg-brand-primary hover:text-white hover:border-brand-primary hover:shadow-[0_8px_30px_rgba(23,163,221,0.4)] focus:outline-none group",
                    direction === 'rtl' ? 'left-2 sm:left-6 lg:left-12' : 'right-2 sm:right-6 lg:right-12'
                  )}
                  aria-label="Next slide"
                >
                  {direction === 'rtl' ? <ArrowLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" strokeWidth={2} /> : <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" strokeWidth={2} />}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
