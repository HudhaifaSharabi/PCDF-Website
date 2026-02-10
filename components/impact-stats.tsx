"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { SectionHeading } from "./ui/section-heading";
import { SectionOrbs } from "./ui/section-orbs";

export function ImpactStats() {
  const { t, direction } = useLanguage();
  const countersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = countersRef.current;
    if (!container) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const start = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      ctx = gsap.context(() => {
        if (!countersRef.current) return;
        const targets = Array.from(
          countersRef.current.querySelectorAll<HTMLElement>("[data-counter]")
        );
        targets.forEach((target) => {
          const endValue = Number(target.dataset.counter);
          const counter = { value: 0 };
          target.textContent = "0";
          gsap.to(counter, {
            value: endValue,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: target,
              start: "top 85%",
            },
            onUpdate: () => {
              const formatted = new Intl.NumberFormat(
                direction === "rtl" ? "ar" : "en"
              ).format(Math.round(counter.value));
              target.textContent = formatted;
            },
          });
        });
      }, countersRef);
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
  }, [direction]);

  return (
    <section id="impact" className="relative bg-surface/50 py-24 dark:bg-bg" dir={direction}>
      <SectionOrbs />
      <div className="relative z-20 mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div className="w-full">
          <SectionHeading title={t.impact.heading} description={t.impact.description} />
        </div>
        <div ref={countersRef} className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.impact.stats.map((stat, i) => {
            const isEven = i % 2 === 0;
            const borderClass = isEven
              ? "border-brand-primary/20 hover:border-brand-primary/60"
              : "border-brand-secondary/20 hover:border-brand-secondary/60";
            const bgClass = isEven
              ? "bg-brand-primary/5 hover:bg-brand-primary/10"
              : "bg-brand-secondary/5 hover:bg-brand-secondary/10";
            const textClass = isEven
              ? "text-brand-primary"
              : "text-brand-secondary";
            const shadowClass = isEven
              ? "shadow-brand-primary/5 hover:shadow-brand-primary/20"
              : "shadow-brand-secondary/5 hover:shadow-brand-secondary/20";
            const iconBgClass = isEven
              ? "bg-brand-primary/10"
              : "bg-brand-secondary/10";

            const icons = [
              "/images/problem/education.svg",
              "/images/problem/health.svg",
              "/images/problem/protection.svg",
            ];

            return (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center gap-4 rounded-3xl border ${borderClass} ${bgClass} p-8 text-center shadow-lg ${shadowClass} transition-all duration-300 hover:-translate-y-1 hover:scale-105 backdrop-blur-sm`}
                role="group"
                aria-label={`${stat.label} ${stat.value}`}
              >
                {/* Icon */}
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full ${iconBgClass} mb-2`}
                >
                  <Image
                    src={icons[i] || icons[0]}
                    alt=""
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>

                <span
                  className={`text-5xl font-bold ${textClass}`}
                  data-counter={stat.value}
                >
                  0
                </span>
                <span className="text-lg font-medium text-muted">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
