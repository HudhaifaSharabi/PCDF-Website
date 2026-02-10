"use client";

import { cn } from "../../lib/utils";

export function SkeletonFallback({
  dir = "ltr",
  className,
}: {
  dir?: "rtl" | "ltr";
  className?: string;
}) {
  return (
    <section
      dir={dir}
      className={cn("min-h-[60vh] bg-bg/50 dark:bg-bg", className)}
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-24">
        <div className="animate-pulse space-y-6">
          <div className="h-6 w-40 rounded-full bg-surface/70" />
          <div className="h-12 w-full max-w-2xl rounded-3xl bg-surface/70" />
          <div className="h-16 w-full max-w-3xl rounded-3xl bg-surface/70" />
          <div className="flex flex-wrap gap-3">
            <div className="h-10 w-40 rounded-full bg-surface/70" />
            <div className="h-10 w-32 rounded-full bg-surface/70" />
          </div>
          <div className="mt-10 h-64 w-full rounded-3xl bg-surface/60" />
        </div>
      </div>
    </section>
  );
}
