"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { useLanguage } from "./language-provider";
import { cn } from "../lib/utils";
import { loadGsap } from "../lib/gsap";

const DUMMY_SLIDES = [
  {
    id: 1,
    title: {
      en: "Crisis in Ukraine",
      ar: "الأزمة في أوكرانيا"
    },
    description: {
      en: "The ongoing conflict continues to displace millions, leaving women and children most vulnerable to humanitarian disaster.",
      ar: "يستمر النزاع المستمر في تشريد الملايين، مما يترك النساء والأطفال أكثر عرضة للكوارث الإنسانية."
    },
    ctaText: {
      en: "Learn more",
      ar: "اكتشف المزيد"
    },
    ctaHref: "/ukraine",
    image: "/A7M00471.jpg",
    imageMobile: "/images/problem/education-bg.jpg",
    tabText: {
      en: "As the war in Ukraine continues unabated, women and girls remain the most vulnerable.",
      ar: "مع استمرار الحرب في أوكرانيا بلا هوادة، تظل النساء والفتيات هن الفئة الأكثر ضعفاً."
    }
  },
  {
    id: 2,
    title: {
      en: "Rights and choices for all",
      ar: "الحقوق والخيارات للجميع"
    },
    description: {
      en: "We are committed to delivering comprehensive health services and ensuring every individual's right to safe choices.",
      ar: "نحن ملتزمون بتقديم خدمات صحية شاملة وضمان حق كل فرد في اختيارات آمنة."
    },
    ctaText: {
      en: "About us",
      ar: "من نحن"
    },
    ctaHref: "/about",
    image: "/90.JPG",
    imageMobile: "/images/stories/amina.jpg",
    tabText: {
      en: "Delivering for women and girls since 1969.",
      ar: "نقدم خدماتنا للنساء والفتيات منذ عام 1969."
    }
  },
  {
    id: 3,
    title: {
      en: "Humanitarian crisis in Sudan",
      ar: "الأزمة الإنسانية في السودان"
    },
    description: {
      en: "Violence has escalated sharply, disrupting access to essential care and pushing the region toward widespread famine.",
      ar: "تصاعد العنف بشكل حاد، مما أدى إلى تعطيل الوصول إلى الرعاية الأساسية ودفع المنطقة نحو مجاعة واسعة النطاق."
    },
    ctaText: {
      en: "Discover more",
      ar: "اكتشف المزيد"
    },
    ctaHref: "/sudan",
    image: "/PCF21-08-2025-543585.jpg",
    imageMobile: "/images/stories/lina.jpg",
    tabText: {
      en: "Civil war has pushed the humanitarian crisis in Sudan to unprecedented levels.",
      ar: "دفعت الحرب الأهلية الأزمة الإنسانية في السودان إلى مستويات غير مسبوقة."
    }
  }
];

export function SliderHero() {
  const { direction } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Cinematic Entrance GSAP Animation
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap || !sectionRef.current) return;
      
      const bgs = bgWrapRef.current?.querySelectorAll('.hero-bg-img');
      const content = contentRef.current;
      
      // Initial states
      if (bgs) gsap.set(bgs, { scale: 1.15 });
      if (content) gsap.set(content, { opacity: 0, y: 50, filter: 'blur(16px)' });
      
      ctx = gsap.context(() => {
        const tl = gsap.timeline();
        if (bgs) {
          tl.to(bgs, { scale: 1, duration: 2.5, ease: 'power2.out' }, 0);
        }
        if (content) {
          tl.to(content, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.4);
        }
      }, sectionRef);
    };
    run();
    return () => { cancelled = true; ctx?.revert(); };
  }, []);

  // Optional: Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % DUMMY_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = DUMMY_SLIDES[activeSlide];
  const langKey = direction === "rtl" ? "ar" : "en";

  return (
    <section ref={sectionRef} dir={direction} className="relative flex h-[100dvh] min-h-[600px] w-full items-center overflow-hidden bg-black text-white">
      {/* Background Images — all stacked, opacity transition only, no unmounting */}
      <div ref={bgWrapRef} className="absolute inset-0 z-0 h-full w-full">
        {DUMMY_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className="absolute inset-0 z-0 transition-opacity duration-[900ms] ease-in-out"
          style={{ opacity: activeSlide === idx ? 1 : 0 }}
        >
          {/* Desktop Image */}
          <Image
            src={s.image}
            alt={s.title.en}
            fill
            priority={idx === 0}
            className="hidden object-cover md:block hero-bg-img"
          />
          {/* Mobile Image */}
          <Image
            src={s.imageMobile}
            alt={s.title.en}
            fill
            priority={idx === 0}
            className="object-cover md:hidden hero-bg-img"
          />
          {/* Gradients for readability */}
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
        </div>
      ))}
      </div>

      <div className="relative z-10 mx-auto w-full h-full flex flex-col justify-end pb-12 sm:pb-16 md:pb-24">
        {/* Content Area */}
        <div ref={contentRef} className="w-full max-w-7xl mx-auto px-6 mt-auto">
          <div className="w-full max-w-3xl space-y-4 md:space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-4 md:space-y-6 min-h-[200px] md:min-h-[220px]"
              >
                <h1 className="text-2xl font-bold leading-snug sm:text-4xl lg:text-6xl">
                  {slide.title[langKey]}
                </h1>
                <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
                  {slide.description[langKey]}
                </p>
                <div>
                  <Button 
                    href={slide.ctaHref} 
                    className="!bg-brand-primary !text-white hover:!bg-brand-primary/90 hover:!scale-105 rounded-full px-8 py-3 text-base md:text-lg font-medium shadow-lg shadow-brand-primary/30 transition-all duration-300"
                  >
                    {slide.ctaText[langKey]}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Steps Pagination indicator */}
            <div className="pt-6 md:pt-10 flex flex-row flex-nowrap gap-2 md:gap-6 w-full overflow-hidden">
              {DUMMY_SLIDES.map((s, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSlide(idx)}
                    className={cn(
                      "group relative flex-1 flex flex-col items-start gap-1 md:gap-2 text-start transition-all duration-300",
                      isActive ? "opacity-100" : "opacity-40 hover:opacity-100"
                    )}
                  >
                    <span className="flex items-center gap-2 mb-1 w-full">
                      <span className="text-[10px] md:text-xs font-medium tracking-wide truncate w-full">
                        {s.title[langKey]}
                      </span>
                    </span>
                    {/* Progress bar line */}
                    <span className="block h-[2px] w-full bg-white/20 rounded-full overflow-hidden relative">
                      {isActive && (
                        <motion.span
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 5, ease: "linear" }}
                          className="absolute start-0 top-0 h-full bg-white"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
