"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { cn } from "../lib/utils";
import { HomeIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { loadGsap } from "../lib/gsap";

export type PageHeroProps = {
  title: string;
  breadcrumbHome: string;
  locale: "ar" | "en";
  imageSrc: string;
  breadcrumbs?: { label: string; href?: string }[];
};

export function PageHero({
  title,
  breadcrumbHome,
  locale,
  imageSrc,
  breadcrumbs,
}: PageHeroProps) {
  const isAr = locale === "ar";
  const headingClass = isAr ? "font-heading" : "font-heading";
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const init = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap || !containerRef.current) return;
      const el = containerRef.current;

      ctx = gsap.context(() => {
        // Hero Section Background Parallax & Animations
        gsap.fromTo(
          ".gsap-hero-bg",
          { scale: 1.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }
        );
        gsap.fromTo(
          ".gsap-hero-title",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power3.out" }
        );
        gsap.fromTo(
          ".gsap-hero-crumb",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: "power3.out" }
        );

        gsap.to(".gsap-hero-bg", {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: ".gsap-hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, el);
    };

    void init();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="gsap-hero-section relative w-full h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Background Image with GSAP Parallax */}
      <div className="absolute inset-x-0 -top-[20%] h-[140%] z-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority
          className="gsap-hero-bg object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay gradient: Darker on the right where text is in RTL */}
        <div
          className={cn(
            "absolute inset-0",
            isAr
              ? "bg-gradient-to-l from-black/80 via-black/40 to-transparent"
              : "bg-gradient-to-r from-black/80 via-black/40 to-transparent"
          )}
        />
      </div>

      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center mt-12 md:mt-16">
        <div
          className={cn(
            "max-w-xl",
            isAr ? "ml-auto text-right" : "mr-auto text-left"
          )}
        >
          <h1
            className={cn(
              "gsap-hero-title text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 drop-shadow-md opacity-0",
              headingClass
            )}
          >
            {title}
          </h1>

          <div className="gsap-hero-crumb opacity-0 flex flex-wrap items-center gap-2 text-white/90 text-sm md:text-base font-medium">
            <Link
              href={`/${locale}`}
              className="flex items-center gap-1.5 hover:text-brand-primary transition-colors"
            >
              <HomeIcon className="w-4 h-4" />
              <span>{breadcrumbHome}</span>
            </Link>

            {isAr ? (
              <ChevronLeft className="w-4 h-4 text-white/60" />
            ) : (
              <ChevronRight className="w-4 h-4 text-white/60" />
            )}

            {breadcrumbs && breadcrumbs.length > 0 ? (
              breadcrumbs.map((crumb, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-brand-primary transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white drop-shadow-sm">
                      {crumb.label}
                    </span>
                  )}
                  {idx < breadcrumbs.length - 1 &&
                    (isAr ? (
                      <ChevronLeft className="w-4 h-4 text-white/60" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white/60" />
                    ))}
                </div>
              ))
            ) : (
              <span className="text-white drop-shadow-sm">{title}</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
