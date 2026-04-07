"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { cn } from "../lib/utils";

// Custom icon representing the two children seen in the design
const ChildrenIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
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

export function ProblemSection() {
  const { t, direction, language: locale } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const cardsWrapRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ── GSAP 3D Flip & Bounce Stagger ──────────────────────────────────────────
  useEffect(() => {
    if (!isMounted) return;
    const section = sectionRef.current;
    if (!section) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      const heading = headingWrapRef.current;
      const cards = cardsWrapRef.current?.querySelectorAll('article');
      const footer = footerRef.current;

      // Initial States
      if (heading) gsap.set(heading, { opacity: 0, rotateX: -90, transformOrigin: 'top center', transformPerspective: 1000 });
      if (cards) gsap.set(cards, { opacity: 0, scale: 0.8, y: 100 });
      if (footer) gsap.set(footer, { opacity: 0, scale: 0.9, y: 30 });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        });

        if (heading) {
          tl.to(heading, {
            opacity: 1, rotateX: 0, duration: 1.2, ease: 'expo.out'
          }, 0);
        }

        if (cards && cards.length) {
          tl.to(cards, {
            opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.15, ease: 'back.out(1.7)'
          }, 0.2);
        }

        if (footer) {
          tl.to(footer, {
            opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'back.out(1.5)'
          }, 0.4 + (cards ? cards.length * 0.15 : 0));
        }

      }, section);
    };

    run();

    return () => { cancelled = true; ctx?.revert(); };
  }, [isMounted, direction, locale]);

  if (!isMounted) return null;

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative isolate bg-[#fafafa] dark:bg-surface/50 text-text"
      dir={direction}
    >

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col px-6 pb-6" style={{ perspective: '1200px' }}>
        
        {/* Custom Header matching the screenshot */}
        <div ref={headingWrapRef} className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center mb-8 sm:mb-12">
          <div className="flex items-center gap-6">
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
            <h2 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
              {t.problem.heading}
            </h2>
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
          </div>
        </div>

        {/* Standard Grid Layout, NO Overlap */}
        <div ref={cardsWrapRef} className="mx-auto grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 px-6 pt-6 ">
          {t.problem.cards.map((card, index) => {
            const overrideTitlesAr = [
              "ضمن مشروع الدعم النفسي.. مؤسسة الرعاية النفسية التنموية تنظم مخيمًا نفسيًا طبيًا",
              "مؤسسة الرعاية النفسية التنموية تنظم فعاليات اليوم العالمي للصحة النفسية",
              "مؤسسة الرعاية النفسية التنموية تقيم ورشة حول الإسعاف النفسي الأولي"
            ];
            const overrideTitlesEn = [
              "As part of the Psychosocial Support Project.. PCF organizes a psychomedical camp",
              "PCF organizes World Mental Health Day events",
              "PCF holds a workshop on Psychological First Aid"
            ];
            const finalTitle = locale === 'ar' ? overrideTitlesAr[index % overrideTitlesAr.length] : overrideTitlesEn[index % overrideTitlesEn.length];

            const images = [
              "/news/0F6A7448.JPG",
              "/news/11-2.jpg",
              "/news/DSC_1073.JPG"
            ];
            const cardImage = images[index % images.length];

            // Dummy date logic
            const dateStr = locale === 'ar' ? "السبت، 15 مارس 2024" : "Saturday, 15 March 2024";

            return (
              <article
                key={card.title}
                className="group relative flex aspect-[6/5] w-full flex-col rounded-[2rem] border border-primary shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-blue-900/30 overflow-hidden [mask-image:radial-gradient(white,black)]"
                aria-label={finalTitle}
              >
                {/* Image Container with explicit rounded corners for the top to be safe */}
                <div className="absolute inset-0 rounded-[2rem] overflow-hidden">
                  <Image
                    src={cardImage}
                    alt={card.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Cyan Brand Color Overlay on Hover */}
                  <div className="absolute inset-0 bg-transparent transition-colors duration-500  mix-blend-multiply z-10" />
                </div>

                {/* Date Tag - Top Corner */}
                <div className="absolute top-4 rtl:right-4 ltr:left-4 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm">
                  <span className="text-xs font-bold tracking-wider text-brand-primary">
                    {dateStr}
                  </span>
                </div>
                
                {/* Frosted Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 flex min-h-[10%] flex-col items-start justify-start border-t border-brand-primary/10 bg-white/70 px-6 py-2 text-start  transition-all duration-500 group-hover:bg-white/95 dark:bg-slate-900/90 dark:group-hover:bg-slate-900 rounded-b-[2rem] z-20">
                  
                  {/* Title */}
                  <h3 className="mb-2 text-l font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-primary transition-colors " title={finalTitle}>
                    {finalTitle}
                  </h3>
                  
                  
                  
                  {/* Read More Button */}
                  <button className="mt-auto flex items-center gap-2 text-sm font-bold text-brand-primary transition-all duration-300 hover:text-cyan-600">
                    {locale === 'ar' ? 'عرض المزيد' : 'Read More'}
                    <svg 
                      className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 rtl:group-hover:-translate-x-1.5 ltr:group-hover:translate-x-1.5" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All News Button Area */}
        <div ref={footerRef} className="mx-auto mt-8 flex w-full justify-center">
          <a
            href="/news"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-brand-primary/30 transition-all hover:scale-105 hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
          >
            <span>{locale === 'ar' ? 'عرض كل الأخبار' : 'View All News'}</span>
            <svg 
              className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
