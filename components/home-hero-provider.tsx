"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { HomeHeroId } from "../data/content";

export type HeroSection = HomeHeroId;

type HomeHeroContextValue = {
  activeSection: HeroSection;
  setActiveSection: (section: HeroSection) => void;
};

const HomeHeroContext = createContext<HomeHeroContextValue | undefined>(undefined);

export function HomeHeroProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<HeroSection>("relief");

  const value = useMemo(
    () => ({
      activeSection,
      setActiveSection
    }),
    [activeSection]
  );

  return <HomeHeroContext.Provider value={value}>{children}</HomeHeroContext.Provider>;
}

export function useHomeHero() {
  const context = useContext(HomeHeroContext);

  if (!context) {
    throw new Error("useHomeHero must be used within a HomeHeroProvider");
  }

  return context;
}