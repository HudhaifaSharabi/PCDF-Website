"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";
import { useLanguage } from "./language-provider";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";
import { HeroSection, useHomeHero } from "./home-hero-provider";
import type { Locale } from "../data/content"; // ✅ هذا فقط للـ type لو تحب، تقدر تشيله وتكتب "ar"|"en"
import { isExternalHref, withLocale } from "../lib/locale";
import { useNavbar } from "./navbar-provider";
import type { NavbarItem } from "./navbar-provider";

export function Navbar({ locale }: { locale: Locale }) {
  const { t, direction } = useLanguage();
  const { activeSection, setActiveSection } = useHomeHero();

  // ✅ API ONLY (لا يوجد fallback من أي data file)
  const { items: apiItems } = useNavbar();

  // اجعلها array آمنة دائمًا
  const navItems = useMemo<NavbarItem[]>(() => {
    return Array.isArray(apiItems) ? apiItems : [];
  }, [apiItems]);

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Home hero menu state
  const [heroMenuOpen, setHeroMenuOpen] = useState(false);
  const heroMenuRef = useRef<HTMLDivElement | null>(null);
  const heroCloseTimeoutRef = useRef<number | null>(null);

  // Navbar dropdown hover state
  const dropdownCloseTimeoutRef = useRef<number | null>(null);

  const openHeroMenu = useCallback(() => {
    if (heroCloseTimeoutRef.current) {
      window.clearTimeout(heroCloseTimeoutRef.current);
      heroCloseTimeoutRef.current = null;
    }
    setHeroMenuOpen(true);
  }, []);

  const scheduleHeroMenuClose = useCallback(() => {
    if (heroCloseTimeoutRef.current)
      window.clearTimeout(heroCloseTimeoutRef.current);
    heroCloseTimeoutRef.current = window.setTimeout(() => {
      setHeroMenuOpen(false);
      heroCloseTimeoutRef.current = null;
    }, 120);
  }, []);

  const closeHeroMenu = useCallback(() => {
    if (heroCloseTimeoutRef.current) {
      window.clearTimeout(heroCloseTimeoutRef.current);
      heroCloseTimeoutRef.current = null;
    }
    setHeroMenuOpen(false);
  }, []);

  const openDropdown = useCallback((id: string) => {
    if (dropdownCloseTimeoutRef.current) {
      window.clearTimeout(dropdownCloseTimeoutRef.current);
      dropdownCloseTimeoutRef.current = null;
    }
    setOpenDropdownId(id);
  }, []);

  const scheduleDropdownClose = useCallback(() => {
    if (dropdownCloseTimeoutRef.current)
      window.clearTimeout(dropdownCloseTimeoutRef.current);
    dropdownCloseTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
      dropdownCloseTimeoutRef.current = null;
    }, 120);
  }, []);

  const closeDropdowns = useCallback(() => {
    if (dropdownCloseTimeoutRef.current) {
      window.clearTimeout(dropdownCloseTimeoutRef.current);
      dropdownCloseTimeoutRef.current = null;
    }
    setOpenDropdownId(null);
  }, []);

  useEffect(() => {
    return () => {
      if (heroCloseTimeoutRef.current)
        window.clearTimeout(heroCloseTimeoutRef.current);
      if (dropdownCloseTimeoutRef.current)
        window.clearTimeout(dropdownCloseTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeroChange = useCallback(
    (section: HeroSection) => {
      if (section !== activeSection) setActiveSection(section);

      const topSection = document.getElementById("top");
      if (topSection)
        topSection.scrollIntoView({ behavior: "smooth", block: "start" });

      closeHeroMenu();
    },
    [activeSection, closeHeroMenu, setActiveSection]
  );

  const handleMenuBlur = useCallback(
    (event: FocusEvent<HTMLDivElement>) => {
      if (!heroMenuRef.current) return;
      const next = event.relatedTarget as Node | null;
      if (next && heroMenuRef.current.contains(next)) return;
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

  const resolveNavbarHref = useCallback(
    (href?: string) => {
      if (!href) return "#";
      if (isExternalHref(href)) return href;
      if (href.startsWith("/")) return `/${locale}${href}`;
      return href;
    },
    [locale]
  );

  useEffect(() => {
    if (!openDropdownId) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-navbar-dropdown]")) return;
      closeDropdowns();
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [openDropdownId, closeDropdowns]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-6 mb-4"
      dir={direction}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-b-3xl px-6 transition-all duration-500",
          scrolled 
            ? "border border-white/10 bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.12)] backdrop-blur-md dark:border-border/50 dark:bg-bg/80 py-3" 
            : "border-transparent bg-transparent shadow-none py-6"
        )}
        aria-label="Main navigation"
      >
        <Link
          href={withLocale(locale, "#top")}
          className="flex items-center gap-2"
          aria-label="PCF logo"
        >
          <Image
            src="/logo-light.png"
            alt="PCF Logo"
            width={120}
            height={120}
            className={cn("transition-opacity", scrolled ? "block dark:hidden" : "hidden")}
            priority
          />
          <Image
            src="/logo-dark.png"
            alt="PCF Logo"
            width={120}
            height={120}
            className={cn("transition-opacity", scrolled ? "hidden dark:block" : "block")}
            priority
          />
        </Link>

        <div className="hidden items-center gap-5 text-sm font-semibold lg:flex">
          {/* ✅ Dynamic navbar items (API ONLY) */}
          {navItems.map((item) => {
            const itemId = item.id ?? item.href ?? item.label ?? "navbar-item";
            const isDropdown =
              item.mode === "dropdown" && (item.children?.length ?? 0) > 0;

            if (!isDropdown) {
              const href = resolveNavbarHref(item.href);
              const targetProps =
                item.targetBlank === 1
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {};

              return (
                <Link
                  key={itemId}
                  href={href}
                  onClick={closeDropdowns}
                  className={cn("group relative transition hover:text-primary", scrolled ? "text-muted" : "text-white/95 hover:text-white drop-shadow-md")}
                  {...targetProps}
                >
                  <span className="relative">
                    {item.label}
                    <span className="pointer-events-none absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary opacity-0 transition group-hover:opacity-100" />
                  </span>
                </Link>
              );
            }

            const isOpen = openDropdownId === itemId;

            return (
              <div
                key={itemId}
                className="relative"
                data-navbar-dropdown
                onMouseEnter={() => openDropdown(itemId)}
                onMouseLeave={scheduleDropdownClose}
                onFocus={() => openDropdown(itemId)}
                onBlur={(e) => {
                  const next = e.relatedTarget as Node | null;
                  const root = e.currentTarget;
                  if (next && root.contains(next)) return;
                  scheduleDropdownClose();
                }}
              >
                <button
                  type="button"
                  className={cn("relative transition hover:text-primary", scrolled ? "text-muted" : "text-white/95 hover:text-white drop-shadow-md")}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => openDropdown(itemId)}
                >
                  <span className="relative">
                    {item.label}
                    <span
                      className={cn(
                        "pointer-events-none absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary transition",
                        isOpen ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </span>
                </button>

                <div
                  onMouseEnter={() => openDropdown(itemId)}
                  onMouseLeave={scheduleDropdownClose}
                  className={cn(
                    "mt-2 w-56 overflow-hidden rounded-2xl border border-border/60 bg-surface/95 p-2 shadow-lg ring-1 ring-border/30 transition dark:border-border/30 dark:bg-surface/95 lg:absolute lg:left-1/2 lg:mt-3 lg:-translate-x-1/2",
                    isOpen
                      ? "pointer-events-auto opacity-100 translate-y-0"
                      : "pointer-events-none opacity-0 -translate-y-1"
                  )}
                >
                  <ul
                    className="flex flex-col gap-1"
                    role="menu"
                    aria-label={item.label ?? "Submenu"}
                  >
                    {item.children?.map((child) => {
                      const childId =
                        child.id ?? child.href ?? child.label ?? itemId;
                      const childHref = resolveNavbarHref(child.href);
                      const childTargetProps =
                        child.targetBlank === 1
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {};

                      return (
                        <li key={childId}>
                          <Link
                            href={childHref}
                            onClick={closeDropdowns}
                            className="group flex w-full items-center gap-3 rounded-xl px-4 py-2 text-start text-sm transition text-muted hover:bg-primary/10 hover:text-text"
                            {...childTargetProps}
                          >
                            <span className="flex h-6 w-6 items-center justify-center">
                              <span className="h-2 w-2 rounded-full bg-primary/70 ring-2 ring-primary/20 transition group-hover:scale-110" />
                            </span>
                            <span className="flex-1">{child.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle className={!scrolled ? "text-white/95 hover:text-white hover:bg-white/10 drop-shadow-md" : "text-muted"} />
          <ThemeToggle className={!scrolled ? "text-white/95 border-white/20 bg-black/20" : ""} />
          {/* Search button */}
          <Link
            href={withLocale(locale, "/search")}
            aria-label={locale === "ar" ? "بحث" : "Search"}
            className={cn("flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-primary/10 hover:text-primary", scrolled ? "text-muted" : "text-white/95 hover:text-white drop-shadow-md")}
          >
            <Search className="h-4 w-4" />
          </Link>
          <Button
            className="hidden text-sm lg:inline-flex"
            href={withLocale(locale, "/contact")}
          >
            {t.nav.donate}
          </Button>
          {/* Mobile menu button */}
          <button
            type="button"
            className={cn("lg:hidden p-2 transition hover:text-primary", scrolled ? "text-text" : "text-white drop-shadow-md")}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full z-40 bg-surface/95 backdrop-blur-lg border-t border-border/60 shadow-lg" dir={direction}>
          <div className="max-w-6xl mx-auto px-6 py-4 space-y-3 max-h-[calc(100vh-100px)] overflow-y-auto">
            {/* Navbar items */}
            {navItems.map((item) => {
              const itemId = item.id ?? item.href ?? item.label ?? "navbar-item";
              const isDropdown = item.mode === "dropdown" && (item.children?.length ?? 0) > 0;

              if (!isDropdown) {
                const href = resolveNavbarHref(item.href);
                const targetProps =
                  item.targetBlank === 1
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {};

                return (
                  <Link
                    key={itemId}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-muted hover:bg-primary/10 hover:text-text transition"
                    {...targetProps}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={itemId} className="space-y-1">
                  <p className="px-4 py-2 font-semibold text-text">{item.label}</p>
                  {item.children?.map((child) => {
                    const childId = child.id ?? child.href ?? child.label ?? itemId;
                    const childHref = resolveNavbarHref(child.href);
                    const childTargetProps =
                      child.targetBlank === 1
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {};

                    return (
                      <Link
                        key={childId}
                        href={childHref}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-muted hover:bg-primary/10 hover:text-text transition rounded-xl"
                        {...childTargetProps}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              );
            })}

            {/* Mobile donate button */}
            <Link
              href={withLocale(locale, "/search")}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-muted hover:bg-primary/10 hover:text-text transition"
            >
              <Search className="h-4 w-4" />
              <span>{locale === "ar" ? "البحث" : "Search"}</span>
            </Link>
            <Button
              className="w-full text-sm mt-4"
              href={withLocale(locale, "/contact")}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.donate}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
