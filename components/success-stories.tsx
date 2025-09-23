"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { cn } from "../lib/utils";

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

  return (
    <section
      id="success"
      dir={direction}
      className="relative isolate min-h-screen overflow-hidden 
                 bg-white text-darkBlue 
                 dark:bg-slate-950 dark:text-white"
      aria-label={language === "ar" ? "قسم النجاح" : "Success Section"}
    >
      {/* خلفية Glow */}
      <div
        className="pointer-events-none absolute -top-40 -end-28 h-[28rem] w-[28rem] rounded-full 
                      bg-cyan-400/25 blur-3xl dark:bg-cyan-400/15"
      />
      <div
        className="pointer-events-none absolute -bottom-56 -start-36 h-[34rem] w-[34rem] rounded-full 
                      bg-primary/30 blur-3xl dark:bg-primary/20"
      />

      {/* العنوان */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold tracking-tight sm:text-5xl"
        >
          {copy.heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mx-auto mt-3 max-w-3xl text-slate-600 dark:text-slate-300"
        >
          {copy.sub}
        </motion.p>
      </div>

      {/* قبل / بعد */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-8 px-6">
        <BeforeAfter
          percent={percent}
          setPercent={setPercent}
          beforeLabel={copy.beforeLabel}
          afterLabel={copy.afterLabel}
          isRTL={isRTL}
        />
      </div>

      {/* النتائج */}
      <ResultsBar items={copy.kpis} cta={copy.cta} isRTL={isRTL} />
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
    <div
      className="relative h-[58vh] min-h-[420px] w-full overflow-hidden 
                    rounded-[2rem] border 
                    border-darkBlue/10 bg-darkBlue/5 
                    shadow-2xl backdrop-blur-md
                    dark:border-white/10 dark:bg-black/30"
    >
      {/* قبل */}
      <div className="absolute inset-0">
        <Image
          src={beforeSrc}
          alt={beforeLabel}
          fill
          sizes="90vw"
          className="object-cover opacity-75 saturate-50"
          priority
        />
        <Badge
          label={beforeLabel}
          align={isRTL ? "left" : "right"}
          tone="muted"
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
        <Badge
          label={afterLabel}
          align={isRTL ? "right" : "left"}
          tone="accent"
        />
      </div>

      {/* مقبض */}
      <div
        className="pointer-events-none absolute inset-y-0 flex items-center"
        style={{ insetInlineStart: `${percent}%` }}
      >
        <div className="pointer-events-auto -ms-3 flex h-full w-6 items-center justify-center">
          <div className="h-full w-[2px] bg-darkBlue/40 dark:bg-white/60" />
          <div
            className="absolute rounded-full border 
                          border-darkBlue/30 bg-darkBlue/10 text-darkBlue/90 
                          dark:border-white/30 dark:bg-white/10 dark:text-white/90 
                          px-2 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur"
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
    </div>
  );
}

/** Badge */
function Badge({ label, align = "left", tone = "accent" }: any) {
  const toneClasses =
    tone === "accent"
      ? "border-cyan-400/50 bg-cyan-200/20 text-cyan-700 dark:border-cyan-300/50 dark:bg-cyan-300/15 dark:text-cyan-100"
      : "border-darkBlue/30 bg-darkBlue/10 text-darkBlue/70 dark:border-white/30 dark:bg-white/10 dark:text-white/80";

  return (
    <div
      className={cn(
        "absolute top-5 z-10 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] backdrop-blur",
        toneClasses,
        align === "left" ? "left-5" : "right-5"
      )}
    >
      {label}
    </div>
  );
}

/** Results Bar */
function ResultsBar({ items, cta, isRTL }: any) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div className="relative z-10 mx-auto mt-10 max-w-6xl px-6 pb-20">
      <div
        ref={ref}
        className="flex flex-col items-stretch gap-4 rounded-[1.5rem] border 
                   border-darkBlue/10 bg-darkBlue/5 
                   dark:border-white/10 dark:bg-white/5 
                   p-4 backdrop-blur
                   md:flex-row md:items-center md:justify-between"
      >
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
          {items.map((k: any, idx: number) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-xl border 
                         border-darkBlue/10 bg-darkBlue/5 
                         dark:border-white/10 dark:bg-white/10 
                         px-4 py-3 text-center"
            >
              <AnimatedNumber
                value={k.value}
                suffix={k.suffix ?? ""}
                inView={inView}
              />
              <div className="mt-1 text-xs text-darkBlue/70 dark:text-slate-200">
                {k.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.a
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.35, delay: 0.25 }}
          href="#cta"
          className="group inline-flex items-center justify-center rounded-full border 
                     border-cyan-400/40 bg-cyan-300/20 text-darkBlue 
                     hover:bg-cyan-300/30 
                     dark:border-cyan-300/40 dark:bg-cyan-400/15 dark:text-white 
                     dark:hover:bg-cyan-400/25
                     px-5 py-3 text-sm font-semibold shadow-sm transition"
        >
          <span className="me-1.5 inline-block h-2 w-2 rounded-full bg-cyan-400 group-hover:scale-125 transition" />
          {cta}
        </motion.a>
      </div>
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
    <div className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-300">
      {display.toLocaleString()}
      {suffix}
    </div>
  );
}
