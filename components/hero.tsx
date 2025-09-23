"use client";

import Image from "next/image";
import { ArrowUpRight, Heart, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import { Button } from "./ui/button";
import { useLanguage } from "./language-provider";
import { gsap } from "../lib/gsap";
import { useHomeHero } from "./home-hero-provider";
import { cn } from "../lib/utils";

export function Hero() {
  const { t, direction } = useLanguage();
  const { activeSection } = useHomeHero();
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
  const isAutoScrollingRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const isRelief = activeSection === "relief";
  const isCommunity = activeSection === "community";
  const isMedia = activeSection === "media";
  const isImmersive = activeSection === "immersive";
  const isHuman = activeSection === "humanity";

  const heroCopy = isImmersive
    ? t.heroImmersive
    : isMedia
    ? t.heroMedia
    : isHuman
    ? t.heroHuman
    : isCommunity
    ? t.heroAlternate
    : t.hero;

  const planLabel =
    t.nav.links.find((link) => link.href === "#plan")?.label || "Learn more";
  const storiesLabel =
    t.nav.links.find((link) => link.href === "#stories")?.label || "Stories";
  const impactLabel =
    t.nav.links.find((link) => link.href === "#impact")?.label || "Impact";

  const tertiaryHref = isImmersive
    ? "#impact"
    : isMedia
    ? "#stories"
    : isHuman
    ? "#stories"
    : "#plan";
  const tertiaryLabel = isImmersive
    ? impactLabel
    : isMedia || isHuman
    ? storiesLabel
    : planLabel;

  const secondaryDetails = (() => {
    if (isImmersive) {
      return {
        label: t.heroImmersive.secondaryCta,
        href: t.heroImmersive.secondaryCtaHref,
      };
    }
    if (isMedia) {
      return {
        label: t.heroMedia.secondaryCta,
        href: t.heroMedia.secondaryCtaHref,
      };
    }
    if (isHuman) {
      return {
        label: t.heroHuman.secondaryCta,
        href: t.heroHuman.secondaryCtaHref,
      };
    }
    if (isRelief) {
      return {
        label: t.hero.secondaryCta,
        href: t.hero.secondaryCtaHref,
      };
    }
    return { label: undefined, href: undefined };
  })();

  const showSecondary = Boolean(
    secondaryDetails.label && secondaryDetails.href
  );

  const sectionClass = cn(
    "relative isolate flex min-h-screen items-center overflow-hidden transition-colors",
    isRelief && "bg-darkBlue text-white",
    isCommunity && "bg-[#060f2a] text-white",
    isMedia && "bg-white text-darkBlue dark:bg-slate-950 dark:text-white",
    isImmersive && "bg-slate-950 text-white",
    isHuman && "bg-slate-900 text-white"
  );

  const badgeClass = cn(
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em]",
    isImmersive
      ? "bg-white/10 text-cyan-200"
      : isMedia
      ? "bg-darkBlue/10 text-darkBlue dark:bg-white/10 dark:text-white"
      : isHuman
      ? "bg-white/10 text-white"
      : "bg-white/10 text-primary"
  );

  const descriptionClass = cn(
    "max-w-xl text-base lg:text-lg",
    isImmersive
      ? "text-cyan-100/80"
      : isMedia
      ? "text-darkBlue/70 dark:text-white/80"
      : isHuman
      ? "text-white/85"
      : "text-white/80"
  );

  const trustNoteClass = cn(
    "text-sm",
    isImmersive
      ? "text-cyan-100/70"
      : isMedia
      ? "text-darkBlue/60 dark:text-white/70"
      : isHuman
      ? "text-white/70"
      : "text-white/70"
  );

  const primaryButtonClass = cn(
    "shadow-glow transition will-change-transform hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-offset-2",
    isImmersive
      ? "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-slate-900 focus-visible:ring-sky-200 focus-visible:ring-offset-slate-950"
      : isMedia
      ? "bg-darkBlue text-white focus-visible:ring-darkBlue/40 focus-visible:ring-offset-white dark:bg-white dark:text-darkBlue dark:focus-visible:ring-white/40 dark:focus-visible:ring-offset-slate-950"
      : isHuman
      ? "bg-white/90 text-slate-900 focus-visible:ring-white/50 focus-visible:ring-offset-slate-900"
      : "focus-visible:ring-white/50"
  );

  const secondaryButtonClass = cn(
    "border-white/30 text-white hover:bg-white/10 hover:shadow-md",
    isMedia &&
      "border-darkBlue/20 text-darkBlue hover:bg-darkBlue/5 focus-visible:ring-darkBlue/30 focus-visible:ring-offset-2",
    isImmersive &&
      "border-cyan-300/40 text-cyan-100 hover:bg-cyan-400/10 focus-visible:ring-cyan-200/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
    isHuman &&
      "border-white/60 text-white hover:bg-white/10 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
  );

  const tertiaryButtonClass = cn(
    "border-white/20 text-white/90 hover:bg-white/10",
    isMedia &&
      "border-darkBlue/20 text-darkBlue hover:bg-darkBlue/5 focus-visible:ring-darkBlue/30 focus-visible:ring-offset-2",
    isImmersive &&
      "border-cyan-300/30 text-cyan-100 hover:bg-cyan-400/10 focus-visible:ring-cyan-200/30 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
    isHuman &&
      "border-white/40 text-white hover:bg-white/10 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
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

  useEffect(() => {
    let cleanupPointer: (() => void) | undefined;
    let cleanupHumanPointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTimeline
        .from("[data-animate=hero-preheading]", {
          y: 30,
          autoAlpha: 0,
          duration: 0.6,
        })
        .from(
          "[data-animate=hero-heading]",
          { y: 40, autoAlpha: 0, duration: 0.8 },
          "-=0.3"
        )
        .from(
          "[data-animate=hero-description]",
          { y: 30, autoAlpha: 0, duration: 0.6 },
          "-=0.4"
        )
        .from(
          "[data-animate=hero-ctas] > *",
          {
            y: 30,
            autoAlpha: 0,
            stagger: 0.15,
            duration: 0.5,
            clearProps: "all",
          },
          "-=0.4"
        );

      if (isRelief && statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.2,
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 80%",
            },
          }
        );
      }

      if (isCommunity && highlightsRef.current) {
        gsap.fromTo(
          highlightsRef.current.children,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            stagger: 0.15,
            ease: "power2.out",
          }
        );
      }

      if (isHuman && humanHighlightsRef.current) {
        gsap.fromTo(
          humanHighlightsRef.current.children,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            stagger: 0.14,
            ease: "power2.out",
          }
        );
      }

      if (isHuman && humanSceneRef.current) {
        const scene = humanSceneRef.current;
        const spotlight = humanSpotlightRef.current;
        const pointerState = {
          x: 0,
          y: 0,
          translateX: 0,
          translateY: 0,
          scale: 1.05,
          intensity: 0,
        };

        const applyPointerState = () => {
          scene.style.setProperty(
            "--bg-translate-x",
            `${pointerState.translateX}px`
          );
          scene.style.setProperty(
            "--bg-translate-y",
            `${pointerState.translateY}px`
          );
          scene.style.setProperty("--bg-scale", `${pointerState.scale}`);
          if (spotlight) {
            spotlight.style.setProperty("--spot-x", `${pointerState.x}px`);
            spotlight.style.setProperty("--spot-y", `${pointerState.y}px`);
            spotlight.style.setProperty(
              "--spot-opacity",
              `${0.35 + pointerState.intensity * 0.25}`
            );
          }
        };

        const animatePointer = (x: number, y: number) => {
          const bounds = scene.getBoundingClientRect();
          const centerX = bounds.width / 2;
          const centerY = bounds.height / 2;
          const dx = x - centerX;
          const dy = y - centerY;
          const maxDistance = Math.max(bounds.width, bounds.height) / 2;
          const intensity = Math.max(
            Math.min(Math.hypot(dx, dy) / maxDistance, 1),
            0.15
          );

          gsap.to(pointerState, {
            x,
            y,
            translateX: dx * 0.08,
            translateY: dy * 0.06,
            scale: 1.05 + intensity * 0.05,
            intensity,
            duration: 0.16,
            ease: "power2.out",
            overwrite: "auto",
            onUpdate: applyPointerState,
          });
        };

        const bounds = scene.getBoundingClientRect();
        pointerState.x = bounds.width / 2;
        pointerState.y = bounds.height / 2;
        applyPointerState();

        const handleMove = (event: PointerEvent) => {
          const rect = scene.getBoundingClientRect();
          animatePointer(event.clientX - rect.left, event.clientY - rect.top);
        };

        const handleEnter = (event: PointerEvent) => handleMove(event);

        const handleLeave = () => {
          gsap.to(pointerState, {
            translateX: 0,
            translateY: 0,
            scale: 1.05,
            intensity: 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
            onUpdate: applyPointerState,
          });
        };

        scene.addEventListener("pointermove", handleMove);
        scene.addEventListener("pointerenter", handleEnter);
        scene.addEventListener("pointerleave", handleLeave);

        cleanupHumanPointer = () => {
          scene.removeEventListener("pointermove", handleMove);
          scene.removeEventListener("pointerenter", handleEnter);
          scene.removeEventListener("pointerleave", handleLeave);
          gsap.killTweensOf(pointerState);
        };
      }

      if (isMedia) {
        if (mediaVideoRef.current) {
          gsap.fromTo(
            mediaVideoRef.current,
            { y: 40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" }
          );
        }
        if (mediaFeaturesRef.current) {
          gsap.fromTo(
            mediaFeaturesRef.current.children,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.4,
              stagger: 0.12,
              ease: "power2.out",
            }
          );
        }
      }

      if (!isMedia && !isImmersive) {
        gsap.utils.toArray<HTMLElement>(".hero-beam").forEach((beam, index) => {
          gsap.to(beam, {
            y: index % 2 === 0 ? 24 : -18,
            repeat: -1,
            yoyo: true,
            duration: 6,
            ease: "sine.inOut",
          });
          gsap.to(beam, {
            yPercent: index % 2 === 0 ? 8 : -6,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              scrub: true,
            },
          });
        });
      }

      if (isImmersive && immersiveMomentsRef.current) {
        gsap.fromTo(
          immersiveMomentsRef.current.children,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.12,
            ease: "power2.out",
            delay: 0.1,
          }
        );
      }

      if (isRelief) {
        gsap.to("[data-parallax=hero-bg]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            scrub: true,
          },
        });
      }
    }, containerRef);

    if (isImmersive && immersiveSceneRef.current) {
      const scene = immersiveSceneRef.current;
      const pointerState = { x: 0, y: 0, tiltX: 0, tiltY: 0 };
      const setPointerX = gsap.quickSetter(scene, "--pointer-x", "px");
      const setPointerY = gsap.quickSetter(scene, "--pointer-y", "px");
      const setTiltX = (value: number) =>
        scene.style.setProperty("--tilt-x", `${value}deg`);
      const setTiltY = (value: number) =>
        scene.style.setProperty("--tilt-y", `${value}deg`);

      const animateTo = (
        x: number,
        y: number,
        tiltX: number,
        tiltY: number,
        duration = 0.45
      ) => {
        gsap.to(pointerState, {
          x,
          y,
          tiltX,
          tiltY,
          duration,
          ease: "power3.out",
          onUpdate: () => {
            setPointerX(pointerState.x);
            setPointerY(pointerState.y);
            setTiltX(pointerState.tiltX);
            setTiltY(pointerState.tiltY);
          },
        });
      };

      const center = () => {
        const bounds = scene.getBoundingClientRect();
        animateTo(bounds.width / 2, bounds.height / 2, 0, 0, 0.6);
      };

      const handleMove = (event: PointerEvent) => {
        const bounds = scene.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const tiltX = (y / bounds.height - 0.5) * 14;
        const tiltY = (x / bounds.width - 0.5) * -14;
        animateTo(x, y, tiltX, tiltY, 0.25);
      };

      const handleEnter = (event: PointerEvent) => {
        handleMove(event);
      };

      const handleLeave = () => {
        center();
      };

      center();
      scene.addEventListener("pointermove", handleMove);
      scene.addEventListener("pointerenter", handleEnter);
      scene.addEventListener("pointerleave", handleLeave);

      cleanupPointer = () => {
        scene.removeEventListener("pointermove", handleMove);
        scene.removeEventListener("pointerenter", handleEnter);
        scene.removeEventListener("pointerleave", handleLeave);
        gsap.killTweensOf(pointerState);
      };
    }

    return () => {
      ctx.revert();
      cleanupPointer?.();
      cleanupHumanPointer?.();
    };
  }, [isRelief, isCommunity, isMedia, isImmersive, isHuman]);

  // Snap scroll from Hero to Problem on first downward scroll/drag only
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let autoScrollTimeout: number | undefined;

    const getProblemEl = () => document.getElementById("problem");

    const scrollToProblem = () => {
      const target = getProblemEl();
      if (!target) return;
      isAutoScrollingRef.current = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      autoScrollTimeout = window.setTimeout(() => {
        isAutoScrollingRef.current = false;
      }, 900);
    };

    const shouldSnapFromHere = () => {
      const rect = container.getBoundingClientRect();
      return rect.top <= 8 && rect.bottom > window.innerHeight / 2;
    };

    const onWheel = (e: WheelEvent) => {
      if (isAutoScrollingRef.current) return;
      if (e.deltaY > 0 && shouldSnapFromHere()) {
        e.preventDefault();
        scrollToProblem();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isAutoScrollingRef.current || touchStartYRef.current == null) return;
      const dy =
        touchStartYRef.current -
        (e.touches[0]?.clientY ?? touchStartYRef.current);
      if (dy > 12 && shouldSnapFromHere()) {
        e.preventDefault();
        scrollToProblem();
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("touchend", onTouchEnd);

    return () => {
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      if (autoScrollTimeout) window.clearTimeout(autoScrollTimeout);
    };
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className={sectionClass}
      dir={direction}
    >
      {isRelief && (
        <Image
          src="/hero-bg.svg"
          alt="Abstract humanitarian collage"
          fill
          priority
          data-parallax="hero-bg"
          className="object-cover opacity-90"
        />
      )}

      {isCommunity && (
        <div aria-hidden="true" className="absolute inset-0">
          <div
            className="size-full bg-cover bg-center bg-fixed opacity-90"
            style={{
              backgroundImage: `url(${t.heroAlternate.backgroundImage})`,
            }}
          />
          <div className="absolute inset-0 bg-darkBlue/70 mix-blend-multiply" />
        </div>
      )}

      {isMedia && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.14),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(94,234,212,0.12),_transparent_60%)]"
        />
      )}

      {isHuman && (
        <div
          ref={humanSceneRef}
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={
            {
              "--bg-translate-x": "0px",
              "--bg-translate-y": "0px",
              "--bg-scale": "1.05",
              "--bg-rotate": "0deg",
              "--spot-x": "50%",
              "--spot-y": "50%",
              "--spot-opacity": "0.45",
            } as CSSProperties
          }
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${t.heroHuman.backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform:
                "translate3d(var(--bg-translate-x), var(--bg-translate-y), 0) scale(var(--bg-scale)) rotate(var(--bg-rotate))",
              transition: "transform 0.2s ease, filter 0.2s ease",
              filter: "saturate(1.05)",
            }}
          />
          <div
            ref={humanSpotlightRef}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={
              {
                "--spot-x": "50%",
                "--spot-y": "50%",
                "--spot-opacity": "0.45",
                background:
                  "radial-gradient(520px at var(--spot-x) var(--spot-y), rgba(255,255,255,var(--spot-opacity)), transparent 72%)",
              } as CSSProperties
            }
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.48),rgba(15,23,42,0.82))]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(280px_at_20%_20%,rgba(14,116,144,0.25),transparent_60%)]" />
        </div>
      )}

      {isImmersive && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <video
            className="h-full w-full object-cover opacity-35 blur-sm"
            poster={t.heroImmersive.backgroundPoster}
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={t.heroImmersive.backgroundVideo} type="video/mp4" />
          </video>
        </div>
      )}

      {!isMedia && !isImmersive && (
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          aria-hidden="true"
        >
          <div className="hero-beam absolute -left-40 top-20 h-64 w-[60rem] -rotate-12 bg-gradient-to-r from-[#5eead4]/30 via-[#5eead4]/10 to-transparent blur-3xl opacity-30" />
          <div className="hero-beam absolute -right-40 bottom-24 h-64 w-[60rem] rotate-12 bg-gradient-to-l from-[#60a5fa]/30 via-[#60a5fa]/10 to-transparent blur-3xl opacity-25" />
        </div>
      )}

      {isImmersive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(8,47,73,0.85),rgba(15,23,42,0.65) 55%,rgba(59,130,246,0.28))]"
        />
      )}

      <div
        className={cn(
          "absolute bottom-6 left-1/2 z-[2] hidden -translate-x-1/2 items-center gap-2 sm:flex",
          isMedia
            ? "text-darkBlue/60 dark:text-white/70"
            : isImmersive
            ? "text-cyan-200/70"
            : "text-white/70"
        )}
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-32 lg:flex-row lg:items-center">
        <div className="w-full max-w-2xl space-y-6" aria-label="Hero copy">
          <span data-animate="hero-preheading" className={badgeClass}>
            <Heart
              className={cn(
                "h-4 w-4",
                isImmersive ? "text-cyan-200" : undefined
              )}
              aria-hidden="true"
            />
            {heroCopy.preheading}
          </span>
          <h1
            data-animate="hero-heading"
            className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            {heroCopy.heading}
          </h1>
          <p data-animate="hero-description" className={descriptionClass}>
            {heroCopy.description}
          </p>
          <div
            data-animate="hero-ctas"
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button
              data-animate="hero-cta-primary"
              href={heroCopy.primaryCtaHref}
              className={primaryButtonClass}
            >
              {heroCopy.primaryCta}
            </Button>
            {showSecondary && (
              <Button
                data-animate="hero-cta-secondary"
                href={secondaryDetails.href}
                variant="outline"
                className={secondaryButtonClass}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span>{secondaryDetails.label}</span>
              </Button>
            )}
            <Button
              data-animate="hero-cta-tertiary"
              href={tertiaryHref}
              variant="outline"
              className={tertiaryButtonClass}
            >
              {tertiaryLabel}
            </Button>
          </div>
          <p className={trustNoteClass}>{heroCopy.trustNote}</p>
        </div>

        {isRelief && (
          <div className="w-full max-w-md space-y-6 rounded-3xl bg-white/10 p-8 backdrop-blur-lg">
            <h2 className="text-lg font-semibold text-white">
              {t.problem.heading}
            </h2>
            <p className="text-sm text-white/70">{t.problem.description}</p>
            <div
              ref={statsRef}
              className="grid grid-cols-1 gap-6 sm:grid-cols-3"
            >
              {t.impact.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/10 p-4 text-center"
                >
                  <p
                    className="text-3xl font-bold text-white"
                    aria-live="polite"
                  >
                    {new Intl.NumberFormat(direction === "rtl" ? "ar" : "en", {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(stat.value)}
                    {stat.suffix || ""}
                  </p>
                  <p className="text-xs text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {isCommunity && (
          <div className="w-full max-w-lg space-y-6 rounded-3xl bg-white/10 p-8 backdrop-blur-lg">
            <h2 className="text-lg font-semibold text-white">
              {t.plan.heading}
            </h2>
            <p className="text-sm text-white/70">{t.plan.description}</p>
            <div
              ref={highlightsRef}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {t.heroAlternate.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4"
                >
                  <p className="text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs text-white/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {isHuman && (
          <div className="w-full max-w-xl space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur">
            <h2 className="text-lg font-semibold text-white">
              {t.heroHuman.heading}
            </h2>
            <p className="text-sm text-white/75">{t.heroHuman.trustNote}</p>
            <div
              ref={humanHighlightsRef}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {t.heroHuman.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-4 text-sm shadow-md shadow-white/10"
                >
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-xs text-white/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {isMedia && (
          <div className="w-full max-w-xl space-y-6">
            <div
              id="media-brief"
              ref={mediaVideoRef}
              className="overflow-hidden rounded-3xl border border-darkBlue/10 bg-darkBlue/5 shadow-lg dark:border-white/10 dark:bg-white/10"
            >
              <video
                className="aspect-video w-full object-cover"
                poster={t.heroMedia.videoPoster}
                autoPlay
                muted
                loop
                playsInline
                aria-label={t.heroMedia.heading}
              >
                <source src={t.heroMedia.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div
              ref={mediaFeaturesRef}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {t.heroMedia.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-darkBlue/10 bg-darkBlue/5 p-4 text-sm shadow-sm dark:border-white/10 dark:bg-white/10"
                >
                  <p className="font-semibold text-darkBlue dark:text-white">
                    {feature.title}
                  </p>
                  <p className="mt-2 text-xs text-darkBlue/70 dark:text-white/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {isImmersive && (
          <div className="w-full max-w-xl space-y-6">
            <div
              id="immersive-deck"
              ref={immersiveSceneRef}
              className="relative overflow-hidden rounded-[2.5rem] border border-cyan-300/20 bg-slate-900/40 shadow-[0_25px_80px_-40px_rgba(14,116,144,0.85)] backdrop-blur"
              style={immersiveStyle}
            >
              <video
                className="absolute inset-0 h-full w-full object-cover opacity-55"
                poster={t.heroImmersive.backgroundPoster}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
              >
                <source
                  src={t.heroImmersive.backgroundVideo}
                  type="video/mp4"
                />
              </video>
              <div
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{
                  background:
                    "radial-gradient(420px at var(--pointer-x) var(--pointer-y), rgba(94,234,212,0.35), transparent 70%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(15,23,42,0.85),rgba(12,74,110,0.55) 55%,rgba(14,116,144,0.4))]" />
              <div
                className="relative flex flex-col gap-4 p-8 text-white"
                style={{
                  transform:
                    "perspective(1200px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))",
                  transformStyle: "preserve-3d",
                }}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">
                  {t.heroImmersive.preheading}
                </p>
                <p className="text-lg font-semibold text-white/90">
                  {t.heroImmersive.heading}
                </p>
                <p className="text-sm text-cyan-100/70">
                  {t.heroImmersive.trustNote}
                </p>
              </div>
            </div>
            <div
              ref={immersiveMomentsRef}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {t.heroImmersive.keyMoments.map((moment) => (
                <div
                  key={moment.title}
                  className="rounded-2xl border border-cyan-300/20 bg-slate-900/60 p-4 text-sm shadow-lg shadow-cyan-500/10 backdrop-blur"
                >
                  <p className="font-semibold text-cyan-200">{moment.title}</p>
                  <p className="mt-2 text-xs text-cyan-100/70">
                    {moment.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
