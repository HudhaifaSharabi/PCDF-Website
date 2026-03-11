"use client";

import { useLanguage } from "./language-provider";
import { ChildrenIcon } from "./ui/children-icon";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function SuccessBannerSection() {
  const { t, direction } = useLanguage();

  // Fallbacks if not yet in translations
  const heading = t.successBanner?.heading || "هكذا يبدو النجاح";
  const subtitle = t.successBanner?.subtitle || ".قبل كان خوف وانقطاع... بعد التدخل صار تعليم آمن، رعاية قريبة، وتمكين حقيقي.";

  const contentRef = useScrollReveal<HTMLDivElement>({
    targets: "h2, .divider-row, p",
    from: { opacity: 0, y: 50 },
    start: "top 80%",
  });
  return (
    <section id="success-banner" className="relative w-full py-24 md:py-32" dir={direction}>
      {/* Fixed Background Image (Parallax Effect) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url('/yemen-young-girls-hero.jpg')` }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
      </div>

      {/* Content Container */}
      <div ref={contentRef} className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 text-center text-white">
        <h2 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl drop-shadow-md">
          {heading}
        </h2>
        
        {/* Icon Divider */}
        <div className="divider-row mt-8 mb-8 flex items-center justify-center gap-6">
          <div className="h-px w-16 bg-white/40"></div>
          <div className="flex -space-x-2 rtl:space-x-reverse text-white">
            <ChildrenIcon className="h-10 w-10 sm:h-12 sm:w-12 drop-shadow-sm" />
          </div>
          <div className="h-px w-16 bg-white/40"></div>
        </div>

        <p className="max-w-3xl text-lg sm:text-xl md:text-2xl font-medium leading-relaxed drop-shadow-sm text-white/90">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
