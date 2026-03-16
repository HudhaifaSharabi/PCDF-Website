"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { Briefcase, Users } from "lucide-react";
import { cn } from "../lib/utils";

export function ImpactStats() {
  const { t, direction, language: locale } = useLanguage();
  const countersRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // ── Dramatic entrance animation ──────────────────────────────────────────
  useEffect(() => {
    const container = countersRef.current;
    if (!container) return;
    let entranceCtx: { revert: () => void } | null = null;
    let cancelled = false;

    const runEntrance = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      // Start everything invisible
      const titleCell = container.querySelector<HTMLElement>('.stat-title-cell');
      const statCells = Array.from(container.querySelectorAll<HTMLElement>('.stat-cell'));

      if (titleCell) gsap.set(titleCell, { opacity: 0, x: direction === 'rtl' ? 120 : -120, skewX: direction === 'rtl' ? -8 : 8 });
      statCells.forEach((el, i) => {
        gsap.set(el, { opacity: 0, y: 100, rotateX: 45, scale: 0.7 });
      });

      entranceCtx = gsap.context(() => {
        // Title cell swoops in from the side
        if (titleCell) {
          gsap.to(titleCell, {
            opacity: 1, x: 0, skewX: 0,
            duration: 1.0,
            ease: 'power4.out',
            scrollTrigger: { trigger: container, start: 'top 80%', once: true },
          });
        }
        // Stat cells fly in with stagger + perspective flip
        statCells.forEach((el, i) => {
          gsap.to(el, {
            opacity: 1, y: 0, rotateX: 0, scale: 1,
            duration: 0.9,
            ease: 'back.out(1.4)',
            delay: 0.2 + i * 0.15,
            scrollTrigger: { trigger: container, start: 'top 80%', once: true },
          });
        });
      }, container);
    };

    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      void runEntrance();
    }, { rootMargin: '100px' });
    obs.observe(container);

    return () => { cancelled = true; obs.disconnect(); entranceCtx?.revert(); };
  }, [direction]);

  const bgImages = [
    "/7-2.JPG", // 0
    "/pcf-human-stories.jpg",      // 1
    "/90.JPG",                   // 2
    "/A7M00471.jpg"    // 3
  ];

  useEffect(() => {
    const container = countersRef.current;
    if (!container) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const start = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      ctx = gsap.context(() => {
        if (!countersRef.current) return;
        const targets = Array.from(
          countersRef.current.querySelectorAll<HTMLElement>("[data-counter]")
        );
        targets.forEach((target) => {
          const endValue = Number(target.dataset.counter);
          const counter = { value: 0 };
          target.textContent = "0";
          gsap.to(counter, {
            value: endValue,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: target,
              start: "top 85%",
            },
            onUpdate: () => {
              const formatted = new Intl.NumberFormat(
                direction === "rtl" ? "ar" : "en"
              ).format(Math.round(counter.value));
              target.textContent = formatted;
            },
          });
        });
      }, countersRef);
    };

    if (typeof IntersectionObserver === "undefined") {
      void start();
      return () => {
        cancelled = true;
        ctx?.revert();
      };
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        void start();
      },
      { rootMargin: "200px" }
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, [direction]);

  // Map icons based on stat index
  const getIconForIndex = (index: number) => {
    if (index === 0) return Briefcase; // 8500
    if (index === 1) return Briefcase; // 220000
    if (index === 2) return Users;     // 60
    if (index === 3) return Briefcase; // 124 (Projects)
    return Briefcase;
  };

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <section id="impact" className="relative w-full border-y border-white/20 overflow-hidden" dir={direction}>
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none bg-black">
        {/* Default Desktop Image */}
        <Image
          src="/yemen-young-girls-hero.jpg"
          alt="Impact background"
          fill
          sizes="100vw"
          className={cn(
            "hidden object-cover md:block transition-opacity duration-700 ease-in-out",
            hoveredIndex === null ? "opacity-100" : "opacity-0"
          )}
        />
        {/* Default Mobile Image */}
        <Image
          src="/pcf-human-stories.jpg"
          alt="Impact background mobile"
          fill
          sizes="100vw"
          className={cn(
            "object-cover md:hidden transition-opacity duration-700 ease-in-out",
            hoveredIndex === null ? "opacity-100" : "opacity-0"
          )}
        />
        
        {/* Hover Images (Desktop & Mobile) */}
        {bgImages.map((src, idx) => (
          <Image
            key={src}
            src={src}
            alt={`Impact background ${idx}`}
            fill
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-700 ease-in-out z-0",
              hoveredIndex === idx ? "opacity-100" : "opacity-0"
            )}
          />
        ))}

        <div className="absolute inset-0 bg-black/60 mix-blend-multiply z-10" />
      </div>

      <div 
        ref={countersRef}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 md:grid-cols-3 md:grid-rows-2 font-heading" style={{ perspective: '1200px' }}
      >
        {/* Title Cell (Spans 2 rows) */}
        <div className="stat-title-cell flex flex-col items-center justify-center p-12 text-center md:col-start-1 md:row-span-2 md:items-start md:border-e border-white/20 md:text-start">
          <h2 className="text-4xl font-extrabold leading-snug text-white drop-shadow-md lg:text-5xl">
            {t.impact.heading}
          </h2>
        </div>

        {/* 8500 Cell (Middle Top) */}
        <StatCell 
          stat={t.impact.stats[0]} 
          icon={getIconForIndex(0)} 
          className="md:col-start-2 md:row-start-1 border-t md:border-t-0 border-b border-white/20 md:border-e hover:bg-brand-primary/60"
          onMouseEnter={() => setHoveredIndex(0)}
          onMouseLeave={() => setHoveredIndex(null)}
        />

        {/* 124 Cell (Middle Bottom) - New 4th Stat */}
        <StatCell 
          stat={t.impact.stats[3]} 
          icon={getIconForIndex(3)} 
          className="md:col-start-2 md:row-start-2 border-b md:border-b-0 border-white/20 md:border-e hover:bg-brand-primary/60"
          onMouseEnter={() => setHoveredIndex(3)}
          onMouseLeave={() => setHoveredIndex(null)}
        />

        {/* 220000 Cell (Left Top) */}
        <StatCell 
          stat={t.impact.stats[1]} 
          icon={getIconForIndex(1)} 
          className="md:col-start-3 md:row-start-1 border-l border-b border-white/20 hover:bg-brand-primary/60"
          onMouseEnter={() => setHoveredIndex(1)}
          onMouseLeave={() => setHoveredIndex(null)}
        />

        {/* 60 Cell (Left Bottom) */}
        <StatCell 
          stat={t.impact.stats[2]} 
          icon={getIconForIndex(2)} 
          className="md:col-start-3 border-l  border-b border-white/20 md:row-start-2 hover:bg-brand-primary/60"
          onMouseEnter={() => setHoveredIndex(2)}
          onMouseLeave={() => setHoveredIndex(null)}
        />
      </div>
    </section>
  );
}

function StatCell({ stat, icon: Icon, className, onMouseEnter, onMouseLeave }: { stat: { label: string, value: number }, icon: any, className?: string, onMouseEnter?: () => void, onMouseLeave?: () => void }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        "stat-cell group relative flex min-h-[280px] flex-col items-center justify-center gap-4 transition-colors duration-300 cursor-default p-8",
        className
      )}
    >
      <Icon className="h-12 w-12 text-white/90 drop-shadow-sm transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
      <span
        className="text-5xl lg:text-6xl font-extrabold text-white drop-shadow-lg"
        data-counter={stat.value}
      >
        0
      </span>
      <span className="text-xl font-bold text-white/90 drop-shadow-md">
        {stat.label}
      </span>
    </div>
  );
}
