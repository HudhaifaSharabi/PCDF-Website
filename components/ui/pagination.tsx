"use client";

import { cn } from "../../lib/utils";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  locale,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  locale: "ar" | "en";
}) {
  if (totalPages <= 1) return null;

  const prevLabel = locale === "ar" ? "السابق" : "Previous";
  const nextLabel = locale === "ar" ? "التالي" : "Next";

  return (
    <nav
      className="mt-10 flex justify-center"
      aria-label={locale === "ar" ? "التنقل بين الصفحات" : "Pagination"}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className={cn(
            "h-11 rounded-full px-4 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60",
            currentPage === 1
              ? "cursor-not-allowed border border-border/60 bg-bg text-muted/60 dark:border-border/30 dark:bg-bg"
              : "border border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-primary/40 hover:text-text dark:border-border/20 dark:bg-surface/10"
          )}
        >
          {prevLabel}
        </button>

        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "h-11 min-w-[44px] rounded-full px-4 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60",
                isActive
                  ? "bg-primary text-on-primary shadow-glow"
                  : "border border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-primary/40 hover:text-text dark:border-border/20 dark:bg-surface/10"
              )}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className={cn(
            "h-11 rounded-full px-4 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60",
            currentPage === totalPages
              ? "cursor-not-allowed border border-border/60 bg-bg text-muted/60 dark:border-border/30 dark:bg-bg"
              : "border border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-primary/40 hover:text-text dark:border-border/20 dark:bg-surface/10"
          )}
        >
          {nextLabel}
        </button>
      </div>
    </nav>
  );
}
