"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import {
  Compass,
  BookOpen,
  Shield,
  HeartHandshake,
  Lightbulb,
} from "lucide-react";
import Image from "next/image";
import { cn } from "../lib/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Keyboard,
  Navigation,
  EffectCoverflow,
} from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

// Custom icon representing the two children seen in the design
const ChildrenIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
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

export function PlanSection() {
  const { language, direction } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const steps = [
    {
      icon: Compass,
      img: "/pcf-human-stories.jpg",
      title: language === "ar" ? "نستمع ونفهم" : "We Listen & Understand",
      desc:
        language === "ar"
          ? "نقترب من العائلات والمجتمعات لنفهم احتياجاتهم الحقيقية وتحدياتهم اليومية."
          : "We sit with families and communities to uncover their real needs and daily struggles.",
    },
    {
      icon: BookOpen,
      img: "/yemen-young-girls-hero.jpg",
      title: language === "ar" ? "نصمم الحلول" : "We Design Solutions",
      desc:
        language === "ar"
          ? "نطور برامج في الصحة والحماية والتعليم تُفصّل لكل حالة، مع الحفاظ على الكرامة."
          : "We co-create programs in health, protection, and education tailored to each situation, preserving dignity.",
    },
    {
      icon: Shield,
      img: "/PCF21-08-2025-543585.jpg",
      title: language === "ar" ? "نمكّن ونحمي" : "We Empower & Protect",
      desc:
        language === "ar"
          ? "نمنح الأفراد الأدوات لبناء حياة آمنة وكريمة، بالشراكة مع المجتمع."
          : "We empower individuals with tools to rebuild safe, dignified lives in partnership with their communities.",
    },
    {
      icon: HeartHandshake,
      img: "/yemen-young-girls-hero-rtl.jpg",
      title: language === "ar" ? "ندعم ونساند" : "We Support & Assist",
      desc:
        language === "ar"
          ? "نقدم الدعم المستمر ونقف إلى جانب الفئات الأشد ضعفاً وقت الأزمات ونوفر لهم شبكة أمان."
          : "We provide constant support and stand by the most vulnerable during crises, offering a safety net.",
    },
    {
      icon: Lightbulb,
      img: "/grid.jpg",
      title:
        language === "ar" ? "نبتكر للمستقبل" : "We Innovate for the Future",
      desc:
        language === "ar"
          ? "نبحث عن حلول مستدامة تضمن للأجيال القادمة فرصاً أفضل للنمو والنجاح والاعتماد على الذات."
          : "We seek sustainable solutions ensuring better growth, success, and self-reliance opportunities for future generations.",
    },
  ];

  return (
    <section
      id="plan"
      dir={direction}
      className="relative flex min-h-screen items-center justify-center bg-surface/50 py-24"
    >
      <div className="relative z-20 w-full flex flex-col items-center">
        {/* Custom Header matching the screenshot */}
        <div className="mx-auto mb-16 flex w-full max-w-4xl flex-col items-center justify-center text-center">
          
         
          <div className="flex items-center gap-6">
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
            <div className="flex -space-x-2 rtl:space-x-reverse">
            </div>
            <h2 className="mb-4 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            {language === "ar"
              ? "رحلتنا بثلاث خطوات"
              : "Our Journey in 3 Steps"}
          </h2>
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
          </div>
        </div>

        <div className="w-full py-16 overflow-hidden">
          <div ref={containerRef} className="w-full">
          <Swiper
            grabCursor={true}
            centeredSlides={true}
            speed={400}
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 12 },
              1024: { slidesPerView: 3, spaceBetween: -280 },
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            keyboard={{ enabled: true }}
            modules={[Autoplay, Keyboard, Navigation]}
            className="w-full"
            dir={direction}
          >
            {steps.map((step, index) => {
              return (
                <SwiperSlide
                  key={index}
                  className="opacity-0 invisible [&.swiper-slide-active]:opacity-100 [&.swiper-slide-active]:visible [&.swiper-slide-prev]:opacity-100 [&.swiper-slide-prev]:visible [&.swiper-slide-next]:opacity-100 [&.swiper-slide-next]:visible [&.swiper-slide-active]:!z-30 [&.swiper-slide-prev]:!z-10 [&.swiper-slide-next]:!z-10 !z-0 flex justify-center transition-all duration-300"
                >
                  {({ isActive }: { isActive: boolean }) => (
                    <article
                      className={cn(
                        "group relative flex aspect-square w-full mx-auto flex-col overflow-hidden rounded-[2.5rem] bg-surface ease-[cubic-bezier(0.25,1,0.5,1)]",
                        isActive
                          ? "shadow-[0_24px_64px_rgba(0,0,0,0.35)] ring-[4px] ring-brand-primary/30"
                          : "shadow-xl",
                      )}
                      style={{
                        transform: isActive ? 'scale(0.81)' : 'scale(0.729)',
                        transition: 'transform 400ms cubic-bezier(0.25,1,0.5,1)',
                      }}
                    >
                      {/* Background Image */}
                      <Image
                        src={step.img}
                        alt={step.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className={cn(
                          "object-cover transition-transform duration-700",
                          isActive
                            ? "scale-105"
                            : "scale-100 group-hover:scale-105",
                        )}
                      />

                      {/* Dark Overlay exactly like the first image */}
                      <div
                        className={cn(
                          "absolute inset-0 transition-colors duration-500",
                          isActive
                            ? "bg-black/30"
                            : "bg-black/60 group-hover:bg-black/50",
                        )}
                      />

                      {/* Content Container */}
                      <div className="relative z-10 flex h-full flex-col p-6 items-center">
                        {/* Floating Icon Circle Top */}
                        <div
                          className="mt-6 flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-all duration-500"
                        >
                          <step.icon
                            className="h-16 w-16 text-[#17A3DD] transition-all duration-500"
                            strokeWidth={1.5}
                          />
                        </div>

                        {/* Title Absolute Center */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 mt-8">
                          <h3
                            className="text-3xl font-bold leading-tight text-white drop-shadow-lg transition-all duration-500 lg:text-4xl text-center"
                          >
                            {step.title}
                          </h3>
                        </div>
                      </div>
                    </article>
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
