"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import type { SuccessBannerSection as SuccessBannerSectionType } from "../src/lib/server/get-homepage";

export function SuccessBannerSection({ data }: { data?: SuccessBannerSectionType }) {
  const { direction } = useLanguage();

  const heading = data?.title || "هكذا يبدو النجاح";
  const subtitle = data?.description || ".قبل كان خوف وانقطاع... بعد التدخل صار تعليم آمن، رعاية قريبة، وتمكين حقيقي.";
  const bgImage = data?.background_image?.startsWith("/") ? `https://admin.pcfyemen.org${data.background_image}` : (data?.background_image || "/yemen-young-girls-hero.jpg");

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      const heading = headingRef.current;
      const subtitle = subtitleRef.current;

      if (heading) gsap.set(heading, { opacity: 0, y: 50, filter: 'blur(16px)' });
      if (subtitle) gsap.set(subtitle, { opacity: 0, y: 30, filter: 'blur(8px)' });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 75%', once: true },
        });

        if (heading) {
          tl.to(heading, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power3.out' }, 0);
        }
        if (subtitle) {
          tl.to(subtitle, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' }, 0.5);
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

  return (
    <section ref={sectionRef} id="success-banner" className="relative w-full py-24 sm:py-40" dir={direction}>
      {/* Fixed Background Image (Parallax Effect) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url('${bgImage}')` }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 text-center text-white">
        <h2 ref={headingRef} className="text-4xl font-extrabold sm:text-5xl lg:text-6xl drop-shadow-md mb-8 sm:mb-12">
          {heading}
        </h2>
        
        {/* Icon Divider */}
       

        <p ref={subtitleRef} className="max-w-3xl text-lg sm:text-xl md:text-2xl font-medium leading-relaxed drop-shadow-sm text-white/90">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
