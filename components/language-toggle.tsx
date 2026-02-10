"use client";

import { Languages } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { useLanguage } from "./language-provider";
import { replaceLocaleInPathname } from "../lib/locale";

export function LanguageToggle() {
  const { language, t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleToggle = () => {
    const nextLocale = language === "en" ? "ar" : "en";
    const nextPath = replaceLocaleInPathname(pathname, nextLocale);
    const search = searchParams.toString();
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const nextUrl = `${nextPath}${search ? `?${search}` : ""}${hash}`;
    router.push(nextUrl);
  };

  return (
    <Button
      onClick={handleToggle}
      variant="ghost"
      className="gap-2 rounded-full border border-transparent px-4 py-2 text-xs font-medium uppercase tracking-wider"
      aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      {t.languageName}
    </Button>
  );
}
