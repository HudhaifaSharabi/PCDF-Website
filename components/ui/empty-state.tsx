import React from "react";

interface EmptyStateProps {
  locale: "ar" | "en";
  isSearching?: boolean;
  message?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ locale, isSearching, message, icon }: EmptyStateProps) {
  return (
    <div className="text-center py-32 bg-surface dark:bg-surface/80 rounded-[2.5rem] border border-dashed border-border/60 dark:border-border/30 mt-8">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-bg flex items-center justify-center text-muted">
          {icon ? (
            icon
          ) : (
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          )}
        </div>
        <p className="text-lg text-muted font-medium">
          {message
            ? message
            : isSearching
            ? locale === "ar"
              ? "لا توجد نتائج مطابقة للبحث."
              : "No results match your search."
            : locale === "ar"
            ? "لا توجد عناصر متاحة حاليا."
            : "No items found at the moment."}
        </p>
      </div>
    </div>
  );
}
