"use client";

import Image from "next/image";
import { BookOpen, ShieldCheck, Stethoscope } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "./language-provider";
import { gsap } from "../lib/gsap";

const iconMap = {
  0: BookOpen,
  1: Stethoscope,
  2: ShieldCheck,
} as const;

export function ProblemSection() {
  const { t, direction } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const orbs = gsap.utils.toArray<HTMLElement>("[data-animate=problem-orb]");
      orbs.forEach((el, index) => {
        gsap.to(el, {
          x: () => gsap.utils.random(-28, 28),
          y: () => gsap.utils.random(-18, 18),
          duration: () => gsap.utils.random(7, 12),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.18,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="problem"
      ref={sectionRef as any}
      className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white"
      dir={direction}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-500/30" />
        <div className="absolute bottom-10 right-10 h-[28rem] w-[28rem] rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/30" />
        <div
          data-animate="problem-orb"
          className="absolute left-1/4 top-16 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300/40 to-emerald-300/30 blur-2xl mix-blend-screen"
        />
        <div
          data-animate="problem-orb"
          className="absolute right-24 top-1/3 h-28 w-28 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-300/40 to-sky-300/30 blur-2xl mix-blend-screen"
        />
        <div
          data-animate="problem-orb"
          className="absolute left-10 bottom-24 h-24 w-24 rounded-full bg-gradient-to-br from-fuchsia-300/30 to-pink-300/25 blur-2xl mix-blend-screen"
        />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-16 px-6 py-24">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-600/70 dark:text-cyan-200/80">
            {t.nav.links.find((link) => link.href === "#problem")?.label || "The Need"}
          </p>
          <h2 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl dark:text-white">
            {t.problem.heading}
          </h2>
          <p className="text-base text-slate-600 sm:text-lg dark:text-slate-200/80">{t.problem.description}</p>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.problem.cards.map((card, index) => {
            const Icon = iconMap[index as keyof typeof iconMap];
            return (
              <article
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-200/40 dark:hover:bg-white/10"
                aria-label={card.title}
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 320px, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/10 to-transparent dark:from-slate-950/80 dark:via-slate-950/20 dark:to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg dark:bg-white/80">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-200/80">{card.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
