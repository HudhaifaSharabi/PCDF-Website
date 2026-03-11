"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "../lib/gsap";

type RevealOptions = {
  /** CSS selector for child elements to stagger. If omitted, animates the container itself. */
  targets?: string;
  /** GSAP vars for fromTo "from" state */
  from?: gsap.TweenVars;
  /** Extra GSAP vars merged into the tween (duration, ease, stagger…) */
  vars?: gsap.TweenVars;
  /** ScrollTrigger start position */
  start?: string;
  /** Delay before tween begins (seconds) */
  delay?: number;
};

/**
 * Attaches a GSAP ScrollTrigger fade/slide-in animation to a section container.
 *
 * @returns containerRef – attach to the root element of the section.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: RevealOptions = {}
) {
  const containerRef = useRef<T | null>(null);

  const {
    targets,
    from = { opacity: 0, y: 50 },
    vars = {},
    start = "top 85%",
    delay = 0,
  } = options;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const init = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      ctx = gsap.context(() => {
        const animTargets = targets ? el.querySelectorAll(targets) : [el];
        if (!animTargets || animTargets.length === 0) return;

        gsap.fromTo(
          animTargets,
          { ...from },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            delay,
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
            ...vars,
          }
        );
      }, el);
    };

    void init();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return containerRef;
}
