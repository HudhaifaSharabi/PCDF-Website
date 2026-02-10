"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { Compass, BookOpen, Shield } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "./ui/section-heading";
import { SectionOrbs } from "./ui/section-orbs";

export function PlanSection() {
  const { language, direction } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const start = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-animate=line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
            },
          }
        );
      }, containerRef);
    };

    if (typeof IntersectionObserver === "undefined") {
      void start();
      return () => {
        cancelled = true;
        ctx?.revert();
      };
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        void start();
      },
      { rootMargin: "200px" }
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, []);

  const steps = [
    {
      icon: Compass,
      img: "/images/plan/listen.jpeg",
      title: language === "ar" ? "نستمع ونفهم" : "We Listen & Understand",
      desc:
        language === "ar"
          ? "نقترب من العائلات والمجتمعات لنفهم احتياجاتهم الحقيقية وتحدياتهم اليومية."
          : "We sit with families and communities to uncover their real needs and daily struggles.",
    },
    {
      icon: BookOpen,
      img: "/images/plan/design.png",
      title: language === "ar" ? "نصمم الحلول" : "We Design Solutions",
      desc:
        language === "ar"
          ? "نطور برامج في الصحة والحماية والتعليم تُفصّل لكل حالة، مع الحفاظ على الكرامة."
          : "We co-create programs in health, protection, and education tailored to each situation, preserving dignity.",
    },
    {
      icon: Shield,
      img: "/images/plan/empower.png",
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
      <SectionOrbs />
      <div ref={containerRef} className="relative z-20 mx-auto max-w-5xl px-6">
        <SectionHeading
          title={language === "ar" ? "رحلتنا بثلاث خطوات" : "Our Journey in 3 Steps"}
          description={
            language === "ar"
              ? "طريق واضح من الاستماع إلى التمكين"
              : "A clear path from listening to empowerment"
          }
        />

        {/* Timeline */}
        <div className="relative">
          <div
            data-animate="line"
            className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-brand-primary to-brand-secondary"
          />

          <div className="flex flex-col gap-24">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;

              // Base colors
              const baseBorder = isEven
                ? "border-brand-primary/40 dark:border-brand-primary/40"
                : "border-brand-secondary/40 dark:border-brand-secondary/40";
              
              const hoverBorder = isEven
                ? "hover:border-brand-primary/80 dark:hover:border-brand-primary/80"
                : "hover:border-brand-secondary/80 dark:hover:border-brand-secondary/80";

              const bgIconClass = isEven
                ? "bg-brand-primary/15 text-brand-primary"
                : "bg-brand-secondary/15 text-brand-secondary";

              const shadowClass = isEven
                ? "shadow-brand-primary/10 hover:shadow-brand-primary/30"
                : "shadow-brand-secondary/10 hover:shadow-brand-secondary/30";

              const cardBgGradient = isEven
                ? "bg-gradient-to-b from-surface/90 to-brand-primary/5 dark:from-surface/20 dark:to-brand-primary/10"
                : "bg-gradient-to-b from-surface/90 to-brand-secondary/5 dark:from-surface/20 dark:to-brand-secondary/10";

              return (
                <motion.article
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  className={`relative z-10 flex flex-col items-center gap-6 rounded-3xl border ${baseBorder} ${hoverBorder} ${cardBgGradient} p-8 text-center shadow-xl ${shadowClass} transition-all duration-300 backdrop-blur-lg ${
                    isEven ? "lg:ml-[20%]" : "lg:mr-[20%]"
                  }`}
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${bgIconClass} shadow-inner transition-colors duration-300`}
                  >
                    <step.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-text">
                    {step.title}
                  </h3>
                  <p className="max-w-md text-base leading-relaxed text-muted">
                    {step.desc}
                  </p>
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl shadow-sm">
                    <Image
                      src={step.img}
                      alt={step.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
