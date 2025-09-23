"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { gsap } from "../lib/gsap";
import { Compass, BookOpen, Shield } from "lucide-react";
import Image from "next/image";

export function PlanSection() {
  const { language, direction } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    return () => ctx.revert();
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
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-24"
    >
      <div ref={containerRef} className="relative mx-auto max-w-5xl px-6">
        {/* Title */}
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-extrabold leading-tight text-darkBlue dark:text-white sm:text-5xl"
          >
            {language === "ar"
              ? "رحلتنا بثلاث خطوات"
              : "Our Journey in 3 Steps"}
          </motion.h2>
          <p className="mt-4 text-lg text-darkBlue/70 dark:text-gray-300">
            {language === "ar"
              ? "طريق واضح من الاستماع إلى التمكين"
              : "A clear path from listening to empowerment"}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div
            data-animate="line"
            className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-primary to-cyan-400"
          />

          <div className="flex flex-col gap-24">
            {steps.map((step, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`relative z-10 flex flex-col items-center gap-6 rounded-3xl border border-white/20 bg-white/70 p-8 text-center shadow-xl backdrop-blur-lg dark:border-white/10 dark:bg-white/5 ${
                  i % 2 === 0 ? "lg:ml-[20%]" : "lg:mr-[20%]"
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-semibold text-darkBlue dark:text-white">
                  {step.title}
                </h3>
                <p className="max-w-md text-base leading-relaxed text-darkBlue/70 dark:text-gray-300">
                  {step.desc}
                </p>
                <div className="relative h-56 w-full overflow-hidden rounded-2xl">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
