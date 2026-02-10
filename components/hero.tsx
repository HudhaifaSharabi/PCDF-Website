"use client";

import Image from "next/image";
import { ArrowUpRight, Heart, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import { Button } from "./ui/button";
import { useLanguage } from "./language-provider";
import { loadGsap } from "../lib/gsap";
import { useHomeHero } from "./home-hero-provider";
import { cn } from "../lib/utils";
import { withLocale } from "../lib/locale";
import { SectionOrbs } from "./ui/section-orbs";

type LocalCopy = {
  preheading: string;
  heading: string;
  description: string;
  trustNote?: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta?: string;
  secondaryCtaHref?: string;
};

function mapCopyFromApi(heroData: any): LocalCopy | null {
  const c = heroData?.copy;
  if (!c) return null;

  if (!c.heading || !c.description || !c.primary_cta || !c.primary_cta_href)
    return null;

  return {
    preheading: c.preheading || "",
    heading: c.heading || "",
    description: c.description || "",
    trustNote: c.trust_note,
    primaryCta: c.primary_cta,
    primaryCtaHref: c.primary_cta_href,
    secondaryCta: c.secondary_cta,
    secondaryCtaHref: c.secondary_cta_href,
  };
}

function HeroSkeleton({ dir }: { dir: "rtl" | "ltr" }) {
  return (
    <section
      id="top"
      dir={dir}
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-secondary text-inverse"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-32">
        <div className="h-10 w-44 animate-pulse rounded-full bg-inverse/10" />
        <div className="mt-6 h-16 w-[min(680px,90%)] animate-pulse rounded-2xl bg-inverse/10" />
        <div className="mt-4 h-20 w-[min(560px,90%)] animate-pulse rounded-2xl bg-inverse/10" />
        <div className="mt-8 flex gap-3">
          <div className="h-12 w-40 animate-pulse rounded-full bg-inverse/10" />
          <div className="h-12 w-40 animate-pulse rounded-full bg-inverse/10" />
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  const { direction, language } = useLanguage();
  const { heroData, activeSection, isLoading } = useHomeHero();

  if (isLoading) return <HeroSkeleton dir={direction} />;
  if (!heroData) return <HeroSkeleton dir={direction} />;

  // ✅ اعتمد على design_id لتحديد تصميم الهيرو (السبب الرئيسي لعدم ظهور items عندك)
  const sectionId = (heroData?.design_id || activeSection) as
    | "relief"
    | "community"
    | "media"
    | "immersive"
    | "humanity";

  const isRelief = sectionId === "relief";
  const isCommunity = sectionId === "community";
  const isMedia = sectionId === "media";
  const isImmersive = sectionId === "immersive";
  const isHuman = sectionId === "humanity";

  const containerRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const highlightsRef = useRef<HTMLDivElement | null>(null);
  const mediaVideoRef = useRef<HTMLDivElement | null>(null);
  const mediaFeaturesRef = useRef<HTMLDivElement | null>(null);
  const immersiveSceneRef = useRef<HTMLDivElement | null>(null);
  const immersiveMomentsRef = useRef<HTMLDivElement | null>(null);
  const humanSceneRef = useRef<HTMLDivElement | null>(null);
  const humanSpotlightRef = useRef<HTMLDivElement | null>(null);
  const humanHighlightsRef = useRef<HTMLDivElement | null>(null);



  const copy = useMemo(() => mapCopyFromApi(heroData), [heroData]);
  if (!copy) return <HeroSkeleton dir={direction} />;

  const primaryHref = withLocale(language, copy.primaryCtaHref);
  const showSecondary = Boolean(copy.secondaryCta && copy.secondaryCtaHref);
  const secondaryHref =
    showSecondary && copy.secondaryCtaHref
      ? withLocale(language, copy.secondaryCtaHref)
      : undefined;

  // ✅ Trim لأي مسافات قد تكسر المسارات
  const backgroundImage = heroData?.media?.background_image?.trim?.() || "";
  const backgroundVideo = heroData?.media?.background_video?.trim?.() || "";
  const backgroundPoster = heroData?.media?.background_poster?.trim?.() || "";

  const mediaVideoUrl = heroData?.media?.media_video_url?.trim?.() || "";
  const mediaVideoPoster = heroData?.media?.media_video_poster?.trim?.() || "";

  // ✅ Items مصدر واحد
  const heroItems = Array.isArray(heroData?.items) ? heroData.items : [];

  const sectionClass = cn(
    "relative flex min-h-screen items-center transition-colors",
    isRelief && "bg-secondary text-inverse",
    isCommunity && "bg-secondary text-inverse",
    isMedia && "bg-bg text-text",
    isImmersive && "bg-secondary text-inverse",
    isHuman && "bg-secondary text-inverse"
  );

  const badgeClass = cn(
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em]",
    isImmersive
      ? "bg-inverse/10 text-primary/80"
      : isMedia
      ? "bg-primary/10 text-text"
      : "bg-inverse/10 text-inverse"
  );

  const descriptionClass = cn(
    "max-w-xl text-base lg:text-lg",
    isImmersive
      ? "text-primary/80"
      : isMedia
      ? "text-muted"
      : "text-inverse/80"
  );

  const trustNoteClass = cn(
    "text-sm",
    isImmersive
      ? "text-primary/70"
      : isMedia
      ? "text-muted/80"
      : "text-inverse/70"
  );

  const primaryButtonClass = cn(
    "shadow-glow transition will-change-transform hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-offset-2",
    isImmersive
      ? "bg-gradient-to-r from-primary via-primary to-secondary text-on-primary focus-visible:ring-primary/40 focus-visible:ring-offset-secondary"
      : isMedia
      ? "bg-secondary text-inverse focus-visible:ring-secondary/40 focus-visible:ring-offset-bg"
      : isHuman
      ? "bg-surface/90 text-text focus-visible:ring-inverse/50 focus-visible:ring-offset-secondary"
      : "focus-visible:ring-inverse/50"
  );

  const secondaryButtonClass = cn(
    "border-inverse/30 text-inverse hover:bg-inverse/10 hover:shadow-md",
    isMedia &&
      "border-secondary/30 text-text hover:bg-secondary/5 focus-visible:ring-secondary/30 focus-visible:ring-offset-2",
    isImmersive &&
      "border-primary/30 text-primary/90 hover:bg-primary/10 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-secondary",
    isHuman &&
      "border-inverse/60 text-inverse hover:bg-inverse/10 focus-visible:ring-inverse/40 focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
  );

  const immersiveStyle = useMemo(() => {
    if (!isImmersive) return undefined;
    return {
      "--pointer-x": "50%",
      "--pointer-y": "50%",
      "--tilt-x": "0deg",
      "--tilt-y": "0deg",
    } as CSSProperties;
  }, [isImmersive]);

  // Animations
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cleanupPointer: (() => void) | undefined;
    let cleanupHumanPointer: (() => void) | undefined;
    let cancelled = false;

    const timeoutId = window.setTimeout(() => {
      void (async () => {
        const gsap = await loadGsap();
        if (cancelled || !gsap) return;

        ctx = gsap.context(() => {
          const heroTimeline = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          heroTimeline
            .from("[data-animate=hero-preheading]", {
              y: 30,
              autoAlpha: 0,
              duration: 0.6,
            })
            .from(
              "[data-animate=hero-heading]",
              { y: 26, autoAlpha: 0, duration: 0.72 },
              "-=0.4"
            )
            .from(
              "[data-animate=hero-description]",
              { y: 18, autoAlpha: 0, duration: 0.6 },
              "-=0.45"
            )
            .from(
              "[data-animate=hero-ctas]",
              { y: 12, autoAlpha: 0, duration: 0.6 },
              "-=0.35"
            );

          if (isRelief && statsRef.current) {
            gsap.from(statsRef.current.children, {
              y: 12,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.08,
              delay: 0.2,
            });
          }

          if (isCommunity && highlightsRef.current) {
            gsap.from(highlightsRef.current.children, {
              y: 10,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.08,
              delay: 0.2,
            });
          }

          if (isMedia && mediaVideoRef.current && mediaFeaturesRef.current) {
            gsap.from(mediaVideoRef.current, {
              y: 12,
              autoAlpha: 0,
              duration: 0.6,
              delay: 0.1,
            });
            gsap.from(mediaFeaturesRef.current.children, {
              y: 10,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.08,
              delay: 0.2,
            });
          }

          if (
            isImmersive &&
            immersiveSceneRef.current &&
            immersiveMomentsRef.current
          ) {
            gsap.from(immersiveSceneRef.current, {
              y: 12,
              autoAlpha: 0,
              duration: 0.6,
              delay: 0.1,
            });
            gsap.from(immersiveMomentsRef.current.children, {
              y: 10,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.08,
              delay: 0.2,
            });

            const el = immersiveSceneRef.current;
            if (el) {
              const onMove = (e: PointerEvent) => {
                const rect = el.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                el.style.setProperty("--pointer-x", `${x}%`);
                el.style.setProperty("--pointer-y", `${y}%`);
                const tiltX = ((y - 50) / 50) * -6;
                const tiltY = ((x - 50) / 50) * 6;
                el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
                el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
              };
              el.addEventListener("pointermove", onMove);
              cleanupPointer = () =>
                el.removeEventListener("pointermove", onMove);
            }
          }

          if (isHuman && humanSceneRef.current && humanSpotlightRef.current) {
            const scene = humanSceneRef.current;
            const spot = humanSpotlightRef.current;

            const onMove = (e: PointerEvent) => {
              const rect = scene.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;

              spot.style.setProperty("--spot-x", `${x}%`);
              spot.style.setProperty("--spot-y", `${y}%`);

              const tx = ((x - 50) / 50) * -14;
              const ty = ((y - 50) / 50) * -10;

              scene.style.setProperty("--bg-translate-x", `${tx.toFixed(2)}px`);
              scene.style.setProperty("--bg-translate-y", `${ty.toFixed(2)}px`);
              scene.style.setProperty("--bg-scale", "1.08");
              scene.style.setProperty(
                "--bg-rotate",
                `${(tx / 40).toFixed(2)}deg`
              );
            };

            scene.addEventListener("pointermove", onMove);
            cleanupHumanPointer = () =>
              scene.removeEventListener("pointermove", onMove);
          }
        }, containerRef);
      })();
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      ctx?.revert();
      cleanupPointer?.();
      cleanupHumanPointer?.();
    };
  }, [sectionId, isCommunity, isHuman, isImmersive, isMedia, isRelief]);

  // Scroll snap (كما هو)

  return (
    <section
      id="top"
      ref={containerRef}
      className={sectionClass}
    >
      <SectionOrbs />
      {/* Backgrounds */}
      {isRelief && backgroundImage && (
        <Image
          src="/hero-bg.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90"
        />
      )}

      {isCommunity && backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-secondary/70 mix-blend-multiply" />
        </div>
      )}

      {isMedia && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at top, rgb(var(--color-primary-rgb) / 0.14), transparent 55%)",
          }}
        />
      )}

      {isImmersive && backgroundVideo && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <video
            className="h-full w-full object-cover opacity-35 blur-sm"
            poster={backgroundPoster || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        </div>
      )}

      <div
        className={cn(
          "absolute bottom-6 left-1/2 z-[2] hidden -translate-x-1/2 items-center gap-2 sm:flex",
          isMedia
            ? "text-muted"
            : isImmersive
            ? "text-primary/70"
            : "text-inverse/70"
        )}
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-32 lg:flex-row lg:items-center">
        {/* Left copy */}
        <div className="w-full max-w-2xl space-y-6" aria-label="Hero copy">
          <span data-animate="hero-preheading" className={badgeClass}>
            <Heart
              className={cn(
                "h-4 w-4",
                isImmersive ? "text-primary" : undefined
              )}
              aria-hidden="true"
            />
            {copy.preheading}
          </span>

          <h1
            data-animate="hero-heading"
            className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            {copy.heading}
          </h1>

          <p data-animate="hero-description" className={descriptionClass}>
            {copy.description}
          </p>

          <div
            data-animate="hero-ctas"
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button href={primaryHref} className={primaryButtonClass}>
              {copy.primaryCta}
            </Button>

            {showSecondary && secondaryHref && (
              <Button
                href={secondaryHref}
                variant="outline"
                className={secondaryButtonClass}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </Button>
            )}
          </div>

          {copy.trustNote ? (
            <p className={trustNoteClass}>{copy.trustNote}</p>
          ) : null}
        </div>

        {/* Right side blocks (items) - ✅ بدون type filtering */}
        {heroItems.length > 0 && isRelief && (
          <div className="w-full max-w-md space-y-6 rounded-3xl bg-inverse/10 p-8 backdrop-blur-lg">
            <div
              ref={statsRef}
              className="grid grid-cols-1 gap-6 sm:grid-cols-3"
            >
              {heroItems.map((it: any, idx: number) => (
                <div
                  key={it.id || it.title || idx}
                  className="rounded-2xl bg-inverse/10 p-4 text-center"
                >
                  <p
                    className="text-3xl font-bold text-inverse"
                    aria-live="polite"
                  >
                    {typeof it.value === "number" ? it.value : ""}
                    {it.suffix || ""}
                  </p>
                  <p className="text-xs text-inverse/70">{it.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {heroItems.length > 0 && isCommunity && (
          <div className="w-full max-w-lg space-y-6 rounded-3xl bg-inverse/10 p-8 backdrop-blur-lg">
            <div
              ref={highlightsRef}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {heroItems.map((it: any, idx: number) => (
                <div
                  key={it.id || it.title || idx}
                  className="rounded-2xl border border-inverse/20 bg-inverse/10 p-4"
                >
                  <p className="text-sm font-semibold text-inverse">{it.title}</p>
                  {it.description ? (
                    <p className="mt-2 text-xs text-inverse/70">
                      {it.description}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {heroItems.length > 0 && isHuman && (
          <div className="w-full max-w-xl space-y-6 rounded-3xl border border-inverse/10 bg-inverse/5 p-8 shadow-lg backdrop-blur">
            <div
              ref={humanHighlightsRef}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {heroItems.map((it: any, idx: number) => (
                <div
                  key={it.id || it.title || idx}
                  className="rounded-2xl border border-inverse/15 bg-inverse/5 p-4 text-sm shadow-md shadow-inverse/10"
                >
                  <p className="font-semibold text-inverse">{it.title}</p>
                  {it.description ? (
                    <p className="mt-2 text-xs text-inverse/70">
                      {it.description}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {isMedia && mediaVideoUrl && (
          <div className="w-full max-w-xl space-y-6">
            <div
              ref={mediaVideoRef}
              className="overflow-hidden rounded-3xl border border-border/40 bg-secondary/5 shadow-lg dark:border-border/20 dark:bg-surface/10"
            >
              <video
                className="aspect-video w-full object-cover"
                poster={mediaVideoPoster || undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src={mediaVideoUrl} type="video/mp4" />
              </video>
            </div>

            {heroItems.length > 0 && (
              <div
                ref={mediaFeaturesRef}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {heroItems.map((it: any, idx: number) => (
                  <div
                    key={it.id || it.title || idx}
                    className="rounded-2xl border border-border/40 bg-secondary/5 p-4 text-sm shadow-sm dark:border-border/20 dark:bg-surface/10"
                  >
                    <p className="font-semibold text-text">
                      {it.title}
                    </p>
                    {it.description ? (
                      <p className="mt-2 text-xs text-muted">
                        {it.description}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {isImmersive && backgroundVideo && (
          <div className="w-full max-w-xl space-y-6">
            <div
              ref={immersiveSceneRef}
              className="relative overflow-hidden rounded-[2.5rem] border border-primary/30 bg-secondary/40 shadow-[0_25px_80px_-40px_rgb(var(--color-primary-rgb)_/_0.6)] backdrop-blur"
              style={immersiveStyle}
            >
              <video
                className="absolute inset-0 h-full w-full object-cover opacity-55"
                poster={backgroundPoster || undefined}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
                preload="metadata"
              >
                <source src={backgroundVideo} type="video/mp4" />
              </video>

              <div
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{
                  background:
                    "radial-gradient(420px at var(--pointer-x) var(--pointer-y), rgb(var(--color-primary-rgb) / 0.35), transparent 70%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(140deg, rgb(var(--color-secondary-rgb) / 0.85), rgb(var(--color-secondary-rgb) / 0.55) 55%, rgb(var(--color-primary-rgb) / 0.4))",
                }}
              />

              <div
                className="relative flex flex-col gap-4 p-8 text-inverse"
                style={{
                  transform:
                    "perspective(1200px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))",
                  transformStyle: "preserve-3d",
                }}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-primary/80">
                  {copy.preheading}
                </p>
                <p className="text-lg font-semibold text-inverse/90">
                  {copy.heading}
                </p>
                {copy.trustNote ? (
                  <p className="text-sm text-primary/70">{copy.trustNote}</p>
                ) : null}
              </div>
            </div>

            {heroItems.length > 0 && (
              <div
                ref={immersiveMomentsRef}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {heroItems.map((it: any, idx: number) => (
                  <div
                    key={it.id || it.title || idx}
                    className="rounded-2xl border border-primary/30 bg-secondary/60 p-4 text-sm shadow-lg shadow-primary/10 backdrop-blur"
                  >
                    <p className="font-semibold text-primary">{it.title}</p>
                    {it.description ? (
                      <p className="mt-2 text-xs text-primary/70">
                        {it.description}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
