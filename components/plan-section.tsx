"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Compass, BookOpen, Shield } from "lucide-react";
import Image from "next/image";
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
  ];

  return (
    <section
      id="plan"
      dir={direction}
      className="relative flex min-h-screen items-center justify-center bg-surface/50 py-24"
    >
      <div ref={containerRef} className="relative z-20 mx-auto max-w-5xl px-6">
        {/* Custom Header matching the screenshot */}
        <div className="mx-auto mb-16 flex w-full max-w-4xl flex-col items-center justify-center text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-text sm:text-4xl lg:text-5xl">
            {language === "ar" ? "رحلتنا بثلاث خطوات" : "Our Journey in 3 Steps"}
          </h2>
          <p className="mb-8 text-base font-medium leading-relaxed text-muted/90 sm:text-lg">
            {language === "ar" ? "طريق واضح من الاستماع إلى التمكين" : "A clear path from listening to empowerment"}
          </p>
          <div className="flex items-center gap-6">
            <div className="h-px w-20 bg-slate-300 dark:bg-slate-700"></div>
            <div className="flex -space-x-2 rtl:space-x-reverse">
              <ChildrenIcon className="h-16 w-16 text-brand-primary" />
            </div>
            <div className="h-px w-20 bg-slate-300 dark:bg-slate-700"></div>
          </div>
        </div>

        {/* 
          Overlapping grid layout. 
          Use gap-6 on mobile, but gap-0 and negative margins on large screens to overlap.
        */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-0 lg:px-8">
          {steps.map((step, index) => {
            const isCenter = index === 1;
            const isFirst = index === 0;
            const isLast = index === 2;

            return (
              <article
                key={index}
                className={cn(
                  "group relative flex h-[500px] flex-col overflow-hidden rounded-[2.5rem] bg-surface transition-all duration-500 hover:-translate-y-2 hover:z-20",
                  // Card stacking and overlapping logic
                  isCenter 
                    ? "z-10 shadow-2xl lg:scale-[1.08]" 
                    : "z-0 shadow-lg",
                  isFirst && "lg:-me-6",
                  isLast && "lg:-ms-6"
                )}
              >
                {/* Background Image */}
                <Image
                  src={step.img}
                  alt={step.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/10" />

                {/* Content Container */}
                <div className="relative z-10 flex h-full flex-col items-center justify-between p-8 text-center">
                  
                  {/* Floating Icon Circle */}
                  <div className="mt-8 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl transition-transform duration-500 group-hover:scale-110">
                    <step.icon className="h-10 w-10 text-brand-primary" strokeWidth={1.5} />
                  </div>
                  
                  {/* Bottom Text */}
                  <div className="mb-4 mt-auto flex flex-col items-center gap-3">
                    <h3 className="text-3xl font-bold leading-tight text-white drop-shadow-md">
                      {step.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-white/90 drop-shadow">
                      {step.desc}
                    </p>
                  </div>

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
