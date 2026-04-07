"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="relative flex h-8 w-14 shrink-0 items-center justify-center rounded-full border-2 border-transparent bg-slate-200 dark:bg-slate-700 opacity-50" aria-hidden="true" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn("relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center justify-start rounded-full border-2 border-transparent bg-slate-200 transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 dark:bg-slate-700 p-0.5", className)}
      aria-label="Toggle Dark Mode"
    >
      <span className="sr-only">Toggle theme</span>
      
      {/* Sun Icon (Background - visible only in dark mode) */}
      <span className={`absolute left-[6px] flex h-full items-center justify-center text-amber-500 transition-opacity duration-200 ${isDark ? 'opacity-100' : 'opacity-0'}`}>
        <Sun className="h-4 w-4" />
      </span>

      {/* Moon Icon (Background - visible only in light mode) */}
      <span className={`absolute right-[6px] flex h-full items-center justify-center text-slate-400 transition-opacity duration-200 ${isDark ? 'opacity-0' : 'opacity-100'}`}>
        <Moon className="h-4 w-4" />
      </span>

      {/* Sliding Pill */}
      <span
        className={`pointer-events-none relative flex h-6 w-6 transform items-center justify-center rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          isDark ? "translate-x-6 rtl:-translate-x-6" : "translate-x-0"
        }`}
      >
        {isDark ? (
           <Moon className="h-4 w-4 text-slate-700" />
        ) : (
           <Sun className="h-4 w-4 text-amber-500" />
        )}
      </span>
    </button>
  );
}
