"use client";

import type { Locale } from "../data/content";
import { ThemeProvider } from "./theme-provider";
import { LanguageProvider } from "./language-provider";

export function Providers({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <ThemeProvider>
      <LanguageProvider locale={locale}>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
