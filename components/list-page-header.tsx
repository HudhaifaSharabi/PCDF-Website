"use client";

import { PageHero } from "./page-hero";
import { Search, X } from "lucide-react";
import { ViewToggle } from "./ui/view-toggle";

type ListPageHeaderProps = {
  locale: "ar" | "en";
  title: string;
  description?: string;
  view: "grid" | "list";
  setView: (view: "grid" | "list") => void;
  query: string;
  setQuery: (value: string) => void;
  resultsCount: number;
  imageSrc?: string;
};

export function ListPageHeader({
  locale,
  title,
  description,
  view,
  setView,
  query,
  setQuery,
  resultsCount,
  imageSrc = "/pcf-human-stories.jpg",
}: ListPageHeaderProps) {
  const searchLabel = locale === "ar" ? "\u0628\u062d\u062b" : "Search";
  const searchPlaceholder =
    locale === "ar"
      ? "\u0627\u0628\u062d\u062b \u0628\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u0648\u0635\u0641"
      : "Search by title or description";
  const isSearching = query.trim().length > 0;

  return (
    <>
      <PageHero
        title={title}
        breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
        locale={locale}
        imageSrc={imageSrc}
        breadcrumbs={[{ label: title }]}
      />

      <div className="flex flex-col gap-6 mb-12 bg-surface dark:bg-surface/80 p-8 rounded-[2.5rem] shadow-sm border border-border/60 dark:border-border/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline-block">
              {title}
            </h1>
            {description && (
              <p className="text-lg text-muted leading-relaxed">
                {description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:block h-12 w-px bg-border mx-2" />
            <span className="text-sm font-medium text-muted uppercase tracking-wider">
              {locale === "ar" ? "\u0639\u0631\u0636:" : "View:"}
            </span>
            <ViewToggle view={view} setView={setView} />
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-xl">
            <label className="sr-only" htmlFor="list-search">
              {searchLabel}
            </label>
            <input
              id="list-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-full border border-border bg-surface px-12 py-3 text-sm text-text shadow-sm focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-border/20 dark:bg-surface/10"
            />
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={locale === "ar" ? "\u0645\u0633\u062d \u0627\u0644\u0628\u062d\u062b" : "Clear search"}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-bg hover:text-text dark:hover:bg-surface/10"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {isSearching && (
            <div className="text-sm text-muted">
              {locale === "ar"
                ? `\u0627\u0644\u0646\u062a\u0627\u0626\u062c: ${resultsCount}`
                : `Results: ${resultsCount}`}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
