"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { useLanguage } from "./language-provider";
import { cn } from "../lib/utils";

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
    image: "/yemen-young-girls-hero.jpg",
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
    image: "/pcf-human-stories.jpg",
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
    <section dir={direction} className="relative flex h-[100dvh] min-h-[600px] w-full items-center overflow-hidden bg-black text-white">
      {/* Background Image with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Desktop Image */}
          <Image
            src={slide.image}
            alt={slide.title[langKey]}
            fill
            priority
            className="hidden object-cover opacity-70 md:block"
          />
          {/* Mobile Image */}
          <Image
            src={slide.imageMobile}
            alt={slide.title[langKey]}
            fill
            priority
            className="object-cover opacity-70 md:hidden"
          />
          {/* Gradients for readability */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto w-full h-full min-h-screen flex flex-col justify-end">
        {/* Content Area */}
        <div className="w-full max-w-7xl mx-auto px-6 pb-24 md:pb-40">
          <div className="w-full max-w-3xl space-y-6 md:space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-6 md:space-y-8"
              >
                <h1 className="text-3xl font-bold leading-snug sm:text-5xl lg:text-7xl">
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
          </div>
        </div>

        {/* Tabs at the bottom */}
        <div className="absolute bottom-0 inset-x-0 border-t border-white/20 bg-black/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-row w-full h-16 md:h-auto">
            {DUMMY_SLIDES.map((s, idx) => {
              const isActive = activeSlide === idx;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSlide(idx)}
                  className={cn(
                    "flex-1 text-start px-2 md:px-6 py-0 md:py-6 transition-all duration-300 relative group overflow-hidden border-e border-white/10 last:border-e-0 flex items-center md:items-start justify-center md:justify-start",
                    isActive ? "bg-white/10" : "bg-transparent hover:bg-white/5"
                  )}
                >
                  {/* Active Indicator Line with Progress Animation */}
                  <div className="absolute top-0 inset-x-0 h-[4px] bg-white/20">
                    {isActive && (
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear" }}
                        className="h-full bg-brand-primary"
                      />
                    )}
                  </div>
                  
                  {/* Text Container (Hidden on Mobile) */}
                  <p className={cn(
                    "hidden md:block text-sm leading-relaxed line-clamp-2 transition-colors duration-300 relative z-10 pt-2",
                    isActive ? "text-white font-medium" : "text-white/60 group-hover:text-white/80"
                  )}>
                    {s.tabText[langKey]}
                  </p>
                  
                  {/* Optional Number for Mobile (Visible instead of text) */}
                  <span className={cn(
                    "md:hidden text-lg font-bold transition-colors",
                    isActive ? "text-white" : "text-white/40 group-hover:text-white/60"
                  )}>
                    0{s.id}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
