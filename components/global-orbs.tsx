"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "../lib/gsap";

export function GlobalOrbs() {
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

      ctx = gsap.context(() => {
        const orbs = gsap.utils.toArray<HTMLElement>("[data-animate=global-orb]");
        orbs.forEach((el, index) => {
          gsap.to(el, {
            x: () => gsap.utils.random(-20, 20),
            y: () => gsap.utils.random(-15, 15),
            duration: () => gsap.utils.random(8, 14),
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
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Set 1: Hero Area (Top) */}
      <div className="absolute top-[-5%] left-[-10%] h-[40%] w-[40%] rounded-full bg-brand-primary/10 blur-[120px]" />
      <div className="absolute top-[5%] right-[-5%] h-[30%] w-[30%] rounded-full bg-brand-secondary/10 blur-[100px]" />
      <div
        data-animate="global-orb"
        className="absolute left-[15%] top-[8%] h-40 w-40 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 blur-3xl mix-blend-screen"
      />

      {/* Set 2: Problem/About Area (~25%) */}
      <div className="absolute top-[22%] right-[-10%] h-[35%] w-[35%] rounded-full bg-brand-primary/5 blur-[130px]" />
      <div
        data-animate="global-orb"
        className="absolute right-[20%] top-[25%] h-48 w-48 rounded-full bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15 blur-3xl mix-blend-screen"
      />
      <div
        data-animate="global-orb"
        className="absolute left-[10%] top-[28%] h-24 w-24 rounded-full bg-gradient-to-br from-brand-secondary/20 to-brand-primary/20 blur-2xl mix-blend-screen"
      />

      {/* Set 3: Plan Section (~50%) */}
      <div className="absolute top-[48%] left-[-15%] h-[40%] w-[30%] rounded-full bg-brand-secondary/5 blur-[120px]" />
      <div
        data-animate="global-orb"
        className="absolute left-[25%] top-[50%] h-36 w-36 rounded-full bg-gradient-to-br from-brand-secondary/15 to-brand-primary/15 blur-3xl mix-blend-screen"
      />
      <div
        data-animate="global-orb"
        className="absolute right-[15%] top-[52%] h-32 w-32 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 blur-3xl mix-blend-screen"
      />

      {/* Set 4: Success/Impact Area (~75%) */}
      <div className="absolute top-[72%] right-[-5%] h-[30%] w-[30%] rounded-full bg-brand-primary/8 blur-[110px]" />
      <div
        data-animate="global-orb"
        className="absolute right-[25%] top-[75%] h-40 w-40 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 blur-3xl mix-blend-screen"
      />
      <div
        data-animate="global-orb"
        className="absolute left-[15%] top-[78%] h-28 w-28 rounded-full bg-gradient-to-br from-brand-secondary/20 to-brand-primary/20 blur-3xl mix-blend-screen"
      />

      {/* Set 5: Partners/Footer Area (~90-100%) */}
      <div className="absolute bottom-[-10%] left-[-5%] h-[35%] w-[35%] rounded-full bg-brand-secondary/10 blur-[120px]" />
      <div
        data-animate="global-orb"
        className="absolute left-[20%] bottom-[5%] h-32 w-32 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 blur-3xl mix-blend-screen"
      />
    </div>
  );
}
