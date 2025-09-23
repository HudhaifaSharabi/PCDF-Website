"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";
import { useLanguage } from "./language-provider";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { cn } from "../lib/utils";
import { HeroSection, useHomeHero } from "./home-hero-provider";

const MotionHeader = motion.header;

export function Navbar() {
  const { t, direction } = useLanguage();
  const { activeSection, setActiveSection } = useHomeHero();
  const [scrolled, setScrolled] = useState(false);
  const [heroMenuOpen, setHeroMenuOpen] = useState(false);
  const heroMenuRef = useRef<HTMLDivElement | null>(null);
  const heroCloseTimeoutRef = useRef<number | null>(null);

  const openHeroMenu = useCallback(() => {
    if (heroCloseTimeoutRef.current) {
      window.clearTimeout(heroCloseTimeoutRef.current);
      heroCloseTimeoutRef.current = null;
    }
    setHeroMenuOpen(true);
  }, []);

  const scheduleHeroMenuClose = useCallback(() => {
    if (heroCloseTimeoutRef.current) {
      window.clearTimeout(heroCloseTimeoutRef.current);
    }
    heroCloseTimeoutRef.current = window.setTimeout(() => {
      setHeroMenuOpen(false);
      heroCloseTimeoutRef.current = null;
    }, 120);
  }, []);

  useEffect(() => {
    return () => {
      if (heroCloseTimeoutRef.current) {
        window.clearTimeout(heroCloseTimeoutRef.current);
        heroCloseTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeHeroMenu = useCallback(() => {
    if (heroCloseTimeoutRef.current) {
      window.clearTimeout(heroCloseTimeoutRef.current);
      heroCloseTimeoutRef.current = null;
    }
    setHeroMenuOpen(false);
  }, []);

  const handleHeroChange = useCallback(
    (section: HeroSection) => {
      if (section !== activeSection) {
        setActiveSection(section);
      }
      const topSection = document.getElementById("top");
      if (topSection) {
        topSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      closeHeroMenu();
    },
    [activeSection, closeHeroMenu, setActiveSection]
  );

  const handleMenuBlur = useCallback(
    (event: FocusEvent<HTMLDivElement>) => {
      if (!heroMenuRef.current) return;
      const next = event.relatedTarget as Node | null;
      if (next && heroMenuRef.current.contains(next)) {
        return;
      }
      scheduleHeroMenuClose();
    },
    [scheduleHeroMenuClose]
  );

  const handleMenuKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Escape") {
        closeHeroMenu();
        (
          heroMenuRef.current?.querySelector(
            "button"
          ) as HTMLButtonElement | null
        )?.focus();
      }
    },
    [closeHeroMenu]
  );

  return (
    <MotionHeader
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-6 py-4 transition-all",
        scrolled
          ? "backdrop-blur bg-white/80 shadow-lg dark:bg-[#060b1a]/80"
          : "bg-transparent"
      )}
      dir={direction}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        <Link
          href="#top"
          className="flex items-center gap-2"
          aria-label="PCDF logo"
        >
          {/* Light mode logo */}
          <Image
            src="/logo-light.png"
            alt="PCDF Logo"
            width={120}
            height={120}
            className="block dark:hidden"
            priority
          />
          {/* Dark mode logo */}
          <Image
            src="/logo-dark.png"
            alt="PCDF Logo"
            width={120}
            height={120}
            className="hidden dark:block"
            priority
          />
        </Link>
        <div className="hidden items-center gap-6 text-sm font-medium lg:flex">
          <div
            ref={heroMenuRef}
            className="relative"
            onMouseEnter={openHeroMenu}
            onMouseLeave={scheduleHeroMenuClose}
            onFocus={openHeroMenu}
            onBlur={handleMenuBlur}
            onKeyDown={handleMenuKeyDown}
          >
            <button
              type="button"
              className="flex items-center gap-2 rounded-full bg-darkBlue/5 px-3 py-1 text-xs text-darkBlue/80 transition hover:bg-darkBlue/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkBlue/30 dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/20"
              aria-haspopup="true"
              aria-expanded={heroMenuOpen}
            >
              {t.nav.homeGroupLabel}
            </button>
            <div
              className={cn(
                "absolute left-1/2 mt-3 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-darkBlue/10 bg-white/95 p-2 shadow-lg ring-1 ring-black/5 transition dark:border-white/10 dark:bg-slate-900/95",
                heroMenuOpen
                  ? "pointer-events-auto opacity-100 translate-y-0"
                  : "pointer-events-none opacity-0 -translate-y-1"
              )}
            >
              <ul
                className="flex flex-col"
                role="menu"
                aria-label={t.nav.homeGroupLabel}
              >
                {t.nav.homeSections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={activeSection === section.id}
                      onClick={() =>
                        handleHeroChange(section.id as HeroSection)
                      }
                      className={cn(
                        "flex w-full items-center justify-between gap-2 rounded-xl px-4 py-2 text-left text-sm transition",
                        activeSection === section.id
                          ? "bg-darkBlue/5 font-semibold text-darkBlue dark:bg-white/10 dark:text-white"
                          : "text-darkBlue/70 hover:bg-darkBlue/5 dark:text-gray-300 dark:hover:bg-white/10"
                      )}
                    >
                      <span>{section.label}</span>
                      {activeSection === section.id && (
                        <span
                          className="size-2 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {t.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-darkBlue/80 transition hover:text-darkBlue dark:text-gray-200 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Button
            data-animate="nav-cta-donate"
            className="hidden text-sm lg:inline-flex"
            href="#cta"
          >
            {t.nav.donate}
          </Button>
        </div>
      </nav>
    </MotionHeader>
  );
}
