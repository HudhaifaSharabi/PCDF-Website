"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";
import { useScrollReveal } from "../hooks/useScrollReveal";
import type { PartnersContent, PartnerItem } from "../src/lib/server/get-partners";

export function PartnersSection({ content }: { content: PartnersContent }) {
  const { direction, language } = useLanguage();

  const headingRef = useScrollReveal<HTMLDivElement>({ from: { opacity: 0, y: 30 }, start: "top 90%" });
  const marqueeRef = useScrollReveal<HTMLDivElement>({ from: { opacity: 0 }, start: "top 88%", delay: 0.2, vars: { duration: 1 } });

  const basePartners = content.partners;
  
  if (!basePartners || basePartners.length === 0) {
    return null;
  }

  const repeatCount = Math.max(2, Math.ceil(10 / basePartners.length));
  const partnersStrip = Array(repeatCount).fill(basePartners).flat();

  return (
    <section
      id="partners"
      className="relative bg-white dark:bg-surface/50 py-12 border-y border-slate-100 dark:border-slate-800"
      dir={direction}
    >
      <div className="relative z-20 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div ref={headingRef} className="flex items-center gap-6 justify-center pb-10 text-center">
          <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
          <h2 className="mb-4 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            {content.heading}
          </h2>
          <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
        </div>

        {/* Marquee */}
        <div 
          ref={marqueeRef}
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
  const Component = partner.website ? "a" : "div";
  const props = partner.website
    ? {
        href: partner.website,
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
          src={partner.logo}
          alt={`${partner.name} logo`}
          fill
          className="object-contain transition-all duration-500"
        />
      </div>
    </Component>
  );
}

