"use client";

import Image from "next/image";
import { BookOpen, ShieldCheck, Stethoscope } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { SectionHeading } from "./ui/section-heading";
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
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="problem"
      ref={sectionRef as any}
      className="relative isolate bg-[#fafafa] dark:bg-surface/50 text-text pb-24 pt-16"
      dir={direction}
    >

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-16 px-6 py-24">
        
        {/* Custom Header matching the screenshot */}
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-text sm:text-4xl lg:text-5xl">
            {t.problem.heading}
          </h2>
          <p className="mb-8 text-base font-medium leading-relaxed text-muted/90 sm:text-lg">
            {t.problem.description}
          </p>
          <div className="flex items-center gap-6">
            <div className="h-px w-20 bg-slate-300 dark:bg-slate-700"></div>
            <div className="flex -space-x-2 rtl:space-x-reverse">
              {/* Decorative icon matching the screenshot */}
              <ChildrenIcon className="w-16 h-16 text-brand-primary" />
            </div>
            <div className="h-px w-20 bg-slate-300 dark:bg-slate-700"></div>
          </div>
        </div>

        {/* Standard Grid Layout, NO Overlap */}
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {t.problem.cards.map((card, index) => {
            const images = [
              "/pcf-human-stories.jpg",
              "/yemen-young-girls-hero.jpg",
              "/PCF21-08-2025-543585.jpg"
            ];
            const cardImage = images[index % images.length];

            return (
              <article
                key={card.title}
                className="group relative flex h-[480px] w-full flex-col rounded-[2rem] border border-blue-100 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-blue-900/30 overflow-hidden [mask-image:radial-gradient(white,black)]"
                aria-label={card.title}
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
                </div>
                
                {/* Frosted Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 flex h-[35%] flex-col items-center justify-center border-t border-brand-primary/10 bg-[#f7f3ed]/10 p-6 text-center backdrop-blur-lg transition-all duration-500 group-hover:bg-[#f7f3ed]/10 dark:bg-slate-900/80 rounded-b-[2rem]">
                  <h3 className="mb-2 text-2xl font-bold text-slate-800 dark:text-slate-100">
                    {card.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-white dark:text-slate-400">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
