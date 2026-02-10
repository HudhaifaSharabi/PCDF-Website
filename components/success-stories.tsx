"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { cn } from "../lib/utils";
import { withLocale } from "../lib/locale";
import { SectionHeading } from "./ui/section-heading";
import { SectionOrbs } from "./ui/section-orbs";

export default function SuccessSectionV3() {
  const { language, direction } = useLanguage();
  const isRTL = direction === "rtl";

  const copy = useMemo(
    () => ({
      heading:
        language === "ar"
          ? "هكذا يبدو النجاح"
          : "This is what success looks like",
      sub:
        language === "ar"
          ? "قبل كان خوف وانقطاع… بعد التدخل صار تعليم آمن، رعاية قريبة، وتمكين حقيقي."
          : "Before: fear and disruption. After our work: safe learning, accessible care, and real empowerment.",
      beforeLabel: language === "ar" ? "قبل" : "Before",
      afterLabel: language === "ar" ? "بعد" : "After",
      kpis: [
        {
          label:
            language === "ar"
              ? "أطفال عادوا للتعليم"
              : "Children back to learning",
          value: 12000,
          suffix: "+",
        },
        {
          label:
            language === "ar" ? "أسر تلقت رعاية" : "Families received care",
          value: 5000,
          suffix: "+",
        },
        {
          label:
            language === "ar"
              ? "نساء وشباب ممكّنون"
              : "Women & youth empowered",
          value: 2000,
          suffix: "+",
        },
      ],
      cta:
        language === "ar"
          ? "اصنع قصة نجاح جديدة"
          : "Create the next success story",
    }),
    [language]
  );

  const [percent, setPercent] = useState(54);
  const ctaHref = withLocale(language, "/contact");

  return (
    <section
      id="success"
      dir={direction}
      className="relative isolate min-h-screen 
                 bg-surface/50 text-text"
      aria-label={language === "ar" ? "قسم النجاح" : "Success Section"}
    >
      <SectionOrbs />

      {/* العنوان */}
      <div className="relative z-10 mx-auto w-full pt-16">
        <SectionHeading title={copy.heading} description={copy.sub} />
      </div>

      {/* قبل / بعد */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-5xl px-6">
        <BeforeAfter
          percent={percent}
          setPercent={setPercent}
          beforeLabel={copy.beforeLabel}
          afterLabel={copy.afterLabel}
          isRTL={isRTL}
        />
      </div>
    </section>
  );
}

/** Before/After Component */
function BeforeAfter({
  percent,
  setPercent,
  beforeLabel,
  afterLabel,
  isRTL,
}: any) {
  const beforeSrc = "/images/success/before.png";
  const afterSrc = "/images/success/after.png";
  const angle = isRTL ? -12 : 12;
  const clipPath = `polygon(0% 0%, ${percent}% 0%, ${
    percent + angle
  }% 100%, 0% 100%)`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.8 }}
      className="relative h-[50vh] min-h-[400px] w-full overflow-hidden 
                    rounded-[2rem] border-2 
                    border-brand-primary/30 bg-surface/50 
                    shadow-2xl shadow-brand-primary/10 backdrop-blur-md
                    transition-all duration-500 hover:border-brand-primary/60 hover:shadow-brand-primary/30"
    >
      {/* قبل */}
      <div className="absolute inset-0">
        <Image
          src={beforeSrc}
          alt={beforeLabel}
          fill
          sizes="90vw"
          className="object-cover opacity-75 saturate-50"
        />
      </div>

      {/* بعد */}
      <div
        className="absolute inset-0 transition-[clip-path] duration-150 ease-out"
        style={{ clipPath }}
      >
        <Image
          src={afterSrc}
          alt={afterLabel}
          fill
          sizes="90vw"
          className="object-cover"
        />

      </div>

      {/* Badges - Moved out to be always visible on top */}
      <Badge
        label={beforeLabel}
        align={isRTL ? "left" : "right"}
      />
      <Badge
        label={afterLabel}
        align={isRTL ? "right" : "left"}
      />

      {/* مقبض */}
      <div
        className="pointer-events-none absolute inset-y-0 flex items-center"
        style={{ insetInlineStart: `${percent}%` }}
      >
        <div className="pointer-events-auto -ms-3 flex h-full w-6 items-center justify-center">
          <div className="h-full w-[2px] bg-brand-primary/60 shadow-[0_0_10px_rgba(23,163,221,0.5)]" />
          <div
            className="absolute rounded-full border-2 
                          border-brand-primary bg-surface/80 text-brand-primary shadow-lg shadow-brand-primary/20
                          px-2 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md"
          >
            {percent}%
          </div>
        </div>
      </div>

      {/* Input Range */}
      <input
        type="range"
        min={0}
        max={100}
        value={percent}
        onChange={(e) => setPercent(parseInt(e.target.value, 10))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </motion.div>
  );
}

/** Badge */
function Badge({ label, align = "left" }: any) {
  return (
    <div
      className={cn(
        "absolute top-6 z-20 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-md transition-transform duration-300 hover:scale-105",
        align === "left" ? "left-6" : "right-6"
      )}
    >
      {label}
    </div>
  );
}



/** Animated Number */
function AnimatedNumber({ value, suffix = "", inView, duration = 1000 }: any) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  React.useEffect(() => {
    if (!inView) return;
    const start = 0;
    const end = value;
    const step = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const p = Math.min(1, (ts - startRef.current) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(start + (end - start) * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      startRef.current = null;
    };
  }, [inView, value, duration]);

  return (
    <div className="text-2xl font-extrabold text-primary">
      {display.toLocaleString()}
      {suffix}
    </div>
  );
}
