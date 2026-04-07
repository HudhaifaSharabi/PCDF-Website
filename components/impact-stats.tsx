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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ── Unified GSAP Entrance & Counters ────────────────────────────────
  useEffect(() => {
    if (!isMounted) return;
    const container = countersRef.current;
    if (!container) return;
    
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const runGSAP = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      const bgContainer = document.querySelector<HTMLElement>('.impact-bg-container');
      const titleCell = container.querySelector<HTMLElement>('.stat-title-cell');
      const statCells = Array.from(container.querySelectorAll<HTMLElement>('.stat-cell'));
      const counterTargets = Array.from(container.querySelectorAll<HTMLElement>("[data-counter]"));

      if (bgContainer) gsap.set(bgContainer, { clipPath: direction === 'rtl' ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' });
      if (titleCell) gsap.set(titleCell, { opacity: 0, scale: 0.8, filter: 'blur(10px)' });
      statCells.forEach((el) => {
        gsap.set(el, { opacity: 0, scale: 0 });
      });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: container, start: 'top 80%', once: true },
        });

        // Background sweep reveal
        if (bgContainer) {
          tl.to(bgContainer, {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.5,
            ease: 'power3.inOut',
          }, 0);
        }

        // Title cell bubble up
        if (titleCell) {
          tl.to(titleCell, {
            opacity: 1, scale: 1, filter: 'blur(0px)',
            duration: 1.2,
            ease: 'expo.out',
          }, 0.4);
        }

        // Stat cells pop with elastic effect
        statCells.forEach((el, i) => {
          tl.to(el, {
            opacity: 1, scale: 1,
            duration: 1.2,
            ease: 'elastic.out(1, 0.5)',
          }, 0.6 + i * 0.15);
        });

        // Counter Animations synced with popup
        counterTargets.forEach((target, i) => {
          const endValue = Number(target.dataset.counter);
          const counterObj = { value: 0 };
          target.textContent = "0";

          gsap.to(counterObj, {
            value: endValue,
            duration: 2,
            ease: "power3.out",
            delay: 0.6 + i * 0.15,
            scrollTrigger: {
              trigger: container, // Use container to avoid target's initial scale:0 confusing ScrollTrigger
              start: "top 80%",
              once: true
            },
            onUpdate: () => {
              target.textContent = new Intl.NumberFormat(direction === "rtl" ? "ar" : "en").format(Math.round(counterObj.value));
            },
          });
        });
      });
    };

    runGSAP();

    return () => { cancelled = true; ctx?.revert(); };
  }, [isMounted, direction]);

  // Map icons based on stat index
  const getIconForIndex = (index: number) => {
    if (index === 0) return Briefcase; // 8500
    if (index === 1) return Briefcase; // 220000
    if (index === 2) return Users;     // 60
    if (index === 3) return Briefcase; // 124 (Projects)
    return Briefcase;
  };

  if (!isMounted) return null;

  const bgImages = [
    "/7-2.JPG", // 0
    "/pcf-human-stories.jpg",      // 1
    "/90.JPG",                   // 2
    "/A7M00471.jpg"    // 3
  ];

  return (
    <section id="impact" className="relative w-full border-y border-white/20 overflow-hidden" dir={direction}>
      {/* Background Image & Overlay */}
      <div className="impact-bg-container absolute inset-0 z-0 select-none pointer-events-none bg-black">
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
