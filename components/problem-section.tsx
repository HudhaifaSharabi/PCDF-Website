"use client";

import Image from "next/image";
import { BookOpen, ShieldCheck, Stethoscope } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { SectionHeading } from "./ui/section-heading";

const iconMap = {
  0: BookOpen,
  1: Stethoscope,
  2: ShieldCheck,
} as const;

import { SectionOrbs } from "./ui/section-orbs";

export function ProblemSection() {
  const { t, direction } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="problem"
      ref={sectionRef as any}
      className="relative isolate min-h-screen bg-surface/50 text-text"
      dir={direction}
    >
      <SectionOrbs />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-16 px-6 py-24">
        <SectionHeading
          eyebrow={t.nav.links.find((link) => link.href === "#problem")?.label || "The Need"}
          title={t.problem.heading}
          description={t.problem.description}
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.problem.cards.map((card, index) => {
            const Icon = iconMap[index as keyof typeof iconMap];
            return (
              <article
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-surface/85 backdrop-blur-xl transition hover:-translate-y-2 hover:border-primary/40 hover:bg-surface dark:border-border/20 dark:bg-surface/10 dark:hover:border-primary/30 dark:hover:bg-surface/20"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/70 via-surface/10 to-transparent dark:from-bg/80 dark:via-bg/20 dark:to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-surface text-text shadow-lg dark:bg-surface/80">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="text-xl font-semibold text-text">{card.title}</h3>
                  <p className="text-sm text-muted">{card.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
