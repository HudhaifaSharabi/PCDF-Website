"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";
import { SectionHeading } from "./ui/section-heading";
import { ChildrenIcon } from "./ui/children-icon";
import type { PartnersContent, PartnerItem } from "../src/lib/server/get-partners";

export function PartnersSection({ content }: { content: PartnersContent }) {
  const { direction } = useLanguage();

  // نكرر القائمة الأساسية لتصبح طويلة بما يكفي (على الأقل 10 عناصر)
  const basePartners = content.partners;
  
  if (!basePartners || basePartners.length === 0) {
    return null;
  }

  const repeatCount = Math.max(2, Math.ceil(10 / basePartners.length));
  const partnersStrip = Array(repeatCount).fill(basePartners).flat();

  return (
    <section
      id="partners"
      className="relative bg-surface/50 py-24"
      dir={direction}
    >
      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <div className="flex items-center gap-6 justify-center py-16 text-center">
          <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
          <div className="flex -space-x-2 rtl:space-x-reverse">
            {/* Decorative icon matching the screenshot */}
            <h2 className="mb-4 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
              {content.heading}
            </h2>
          </div>
          <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
        </div>
        

        {/* Infinite Marquee using Dual-Strip Method for seamless loop */}
        {/* Force LTR so it always scrolls L -> R visually */}
        <div 
          className="group relative mt-16 flex overflow-hidden py-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          dir="ltr"
        >
          {/* Strip 1 */}
          <div className="flex w-max shrink-0 animate-marquee-infinite items-center gap-8 group-hover:[animation-play-state:paused]">
            {partnersStrip.map((partner, i) => (
              <PartnerCard key={`s1-${i}`} partner={partner} index={i} />
            ))}
          </div>
          {/* Strip 2 (Clone) */}
          <div className="flex w-max shrink-0 animate-marquee-infinite items-center gap-8 group-hover:[animation-play-state:paused]" aria-hidden="true">
             {partnersStrip.map((partner, i) => (
              <PartnerCard key={`s2-${i}`} partner={partner} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}



function PartnerCard({ partner, index }: { partner: PartnerItem; index: number }) {
  const { direction, language } = useLanguage();
  const Component = partner.website ? "a" : "div";
  const props = partner.website
    ? {
        href: partner.website,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  const isEven = index % 2 === 0;
  const borderClass = isEven
    ? "border-brand-primary/30 hover:border-brand-primary/80"
    : "border-brand-secondary/30 hover:border-brand-secondary/80";
  const bgClass = isEven
    ? "bg-brand-primary/5 hover:bg-brand-primary/10"
    : "bg-brand-secondary/5 hover:bg-brand-secondary/10";
  const textClass = isEven
    ? "text-brand-primary"
    : "text-brand-secondary";
  const glowRaw = isEven ? "23, 163, 221" : "58, 101, 110";

  return (
    <Component
      {...(props as any)}
      className={`group relative mr-0 flex h-40 w-64 flex-shrink-0 cursor-pointer items-center justify-center 
                 rounded-3xl border ${borderClass} ${bgClass} p-6 
                 shadow-sm backdrop-blur-sm transition-all duration-300 
                 hover:-translate-y-2 hover:shadow-[0_15px_30px_-5px_rgb(${glowRaw}/0.2)]
                 dark:bg-surface/10`}
    >
      <div className="relative h-20 w-40 transition-all duration-300 group-hover:scale-95 group-hover:opacity-20 group-hover:blur-sm">
        <Image
          src={partner.logo}
          alt={`${partner.name} logo`}
          fill
          className="object-contain transition-all duration-500"
        />
      </div>
      
      {/* Text Reveal on Hover (No Background) */}
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
         <span className={`text-sm font-bold ${textClass}`}>
           {language === 'ar' ? "زيارة الموقع" : "Visit Website"}
         </span>
         <div className={`h-0.5 w-8 opacity-50 ${isEven ? "bg-brand-primary" : "bg-brand-secondary"}`} />
         <p className="text-xs font-medium text-muted">
            {partner.name}
         </p>
      </div>
    </Component>
  );
}
