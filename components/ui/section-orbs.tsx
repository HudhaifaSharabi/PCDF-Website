"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "../../lib/gsap";

export function SectionOrbs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const start = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      // Randomize initial positions slightly to avoid exact repetition across sections
      ctx = gsap.context(() => {
        const orbs = gsap.utils.toArray<HTMLElement>("[data-animate=section-orb]");
        orbs.forEach((el, index) => {
          gsap.to(el, {
            x: () => gsap.utils.random(-25, 25),
            y: () => gsap.utils.random(-20, 20),
            duration: () => gsap.utils.random(6, 10),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2,
          });
        });
      }, containerRef);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        void start();
      },
      { rootMargin: "100px" }
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 overflow-visible"
      aria-hidden="true"
    >
      <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#17a3dd] blur-3xl opacity-10" />
      <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-[#17a3dd] blur-3xl opacity-10" />
      
      <div
        data-animate="section-orb"
        className="absolute left-[15%] top-[20%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#17a3dd] blur-2xl mix-blend-screen opacity-30"
      />
      <div
        data-animate="section-orb"
        className="absolute right-[15%] bottom-[20%] h-32 w-32 -translate-y-1/2 rounded-full bg-[#17a3dd] blur-2xl mix-blend-screen opacity-30"
      />
    </div>
  );
}
