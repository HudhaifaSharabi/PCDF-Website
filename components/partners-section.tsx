"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import type { PartnersSection as PartnersSectionType, PartnerItem } from "../src/lib/server/get-homepage";

export function PartnersSection({ data }: { data?: PartnersSectionType }) {
  const { direction, language } = useLanguage();

  const sectionRef = useRef<HTMLElement>(null);
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      const heading = headingWrapRef.current;
      const marquee = marqueeWrapRef.current;

      if (heading) gsap.set(heading, { opacity: 0, y: -40 });
      if (marquee) gsap.set(marquee, { opacity: 0, scaleX: 1.2 });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 85%', once: true },
        });

        if (heading) {
          tl.to(heading, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 0);
        }
        if (marquee) {
          tl.to(marquee, { opacity: 1, scaleX: 1, duration: 1.5, ease: 'elastic.out(1, 0.5)' }, 0.3);
        }
      }, section);
    };

    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      void run();
    }, { rootMargin: '100px' });
    obs.observe(section);

    return () => { cancelled = true; obs.disconnect(); ctx?.revert(); };
  }, []);

  const basePartners = data?.partners;
  
  if (!basePartners || basePartners.length === 0) {
    return null;
  }

  const repeatCount = Math.max(2, Math.ceil(10 / basePartners.length));
  const partnersStrip = Array(repeatCount).fill(basePartners).flat();

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="relative bg-white dark:bg-surface/50 py-20 sm:py-20 border-y border-slate-100 dark:border-slate-800 overflow-hidden"
      dir={direction}
    >
      <div className="relative z-20 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div ref={headingWrapRef} className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center mb-16 sm:mb-16">
          <div className="flex items-center gap-6">
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
            <h2 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl pb-6">
              {data?.title || (language === "ar" ? "شركاؤنا" : "Our Partners")}
            </h2>
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
          </div>
        </div>

        {/* Marquee */}
        <div 
          ref={marqueeWrapRef}
          className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          dir="ltr"
        >
          {/* Strip 1 */}
          <div className="flex w-max shrink-0 animate-marquee-infinite items-center group-hover:[animation-play-state:paused]">
            {partnersStrip.map((partner, i) => (
              <PartnerCard key={`s1-${i}`} partner={partner} language={language} />
            ))}
          </div>
          {/* Strip 2 (Clone) */}
          <div className="flex w-max shrink-0 animate-marquee-infinite items-center group-hover:[animation-play-state:paused]" aria-hidden="true">
            {partnersStrip.map((partner, i) => (
              <PartnerCard key={`s2-${i}`} partner={partner} language={language} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnerCard({ partner, language }: { partner: PartnerItem; language: string }) {
  const Component = partner.website_url ? "a" : "div";
  const props = partner.website_url
    ? {
        href: partner.website_url,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <Component
      {...(props as any)}
      className="group relative mx-3 flex h-24 w-52 flex-shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-primary/40"
    >
      <div className="relative h-12 w-full transition-all duration-300 group-hover:scale-105">
        <Image
          src={partner.logo_url?.startsWith("/") ? `https://admin.pcfyemen.org${partner.logo_url}` : (partner.logo_url || "/7-2.JPG")}
          alt={`${partner.name || "Partner"} logo`}
          fill
          className="object-contain transition-all duration-500"
        />
      </div>
    </Component>
  );
}

