"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnyItem } from "../lib/types";
import { ItemCard } from "./item-card";
import { ViewToggle } from "./ui/view-toggle";
import { PageHero } from "./page-hero";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "../lib/utils";

const PAGE_SIZE = 9;

interface ListPageTemplateProps {
  title: string;
  description?: string;
  items: AnyItem[];
  locale: "ar" | "en";
  itemComponent?: React.ElementType<{ item: any; view: "grid" | "list"; locale: "ar" | "en" }>;
  imageSrc?: string;
}

export function ListPageTemplate({
  title,
  description,
  items,
  locale,
  itemComponent: ItemComponent,
  imageSrc = "/pcf-human-stories.jpg",
}: ListPageTemplateProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState(initialQuery);
  const [currentPage, setCurrentPage] = useState(1);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = useMemo(() => {
    if (!normalizedQuery) return items;

    return items.filter((item) => {
      const content = item.content?.[locale];
      const titleText = content?.title ?? "";
      const descriptionText = content?.description ?? "";
      const parsedDate = new Date(item.date);
      const formattedDate = isNaN(parsedDate.getTime()) 
        ? item.date 
        : new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(parsedDate);
      const haystack = `${titleText} ${descriptionText} ${item.date} ${formattedDate}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [items, locale, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pagedItems = filteredItems.slice(startIndex, startIndex + PAGE_SIZE);
  const showPagination = filteredItems.length > PAGE_SIZE;
  const showEmptyState = filteredItems.length === 0;
  const isSearching = normalizedQuery.length > 0;

  useEffect(() => {
    setCurrentPage(1);
  }, [items.length, normalizedQuery]);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages));
  }, [totalPages]);

  const searchLabel = locale === "ar" ? "\u0628\u062d\u062b" : "Search";
  const searchPlaceholder =
    locale === "ar"
      ? "\u0627\u0628\u062d\u062b \u0628\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u0648\u0635\u0641"
      : "Search by title or description";
  const prevLabel = locale === "ar" ? "\u0627\u0644\u0633\u0627\u0628\u0642" : "Previous";
  const nextLabel = locale === "ar" ? "\u0627\u0644\u062a\u0627\u0644\u064a" : "Next";

  return (
    <>
      <PageHero
        title={title}
        breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
        locale={locale}
        imageSrc={imageSrc}
        breadcrumbs={[{ label: title }]}
      />
      <div className="bg-bg dark:bg-bg min-h-screen pt-12">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-6 mb-12 bg-surface dark:bg-surface/80 p-8 rounded-[2.5rem] shadow-sm border border-border/60 dark:border-border/20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              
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
                  ? `\u0627\u0644\u0646\u062a\u0627\u0626\u062c: ${filteredItems.length}`
                  : `Results: ${filteredItems.length}`}
              </div>
            )}
          </div>
        </motion.div>
        
        <motion.div 
            layout 
            className={view === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "flex flex-col gap-8 max-w-5xl mx-auto"}
        >
          <AnimatePresence mode="popLayout">
              {pagedItems.map((item, index) => (
              <motion.div
                  key={item.id}
                  layout
                  className="h-full"
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1, 
                      type: "spring",
                      stiffness: 100,
                      damping: 15
                  }}
              >
                  {ItemComponent ? (
                    <ItemComponent item={item} view={view} locale={locale} />
                  ) : (
                    <ItemCard item={item} view={view} locale={locale} />
                  )}
              </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {showPagination && (
          <nav
            className="mt-12 flex justify-center"
            aria-label={locale === "ar" ? "\u0627\u0644\u062a\u0646\u0642\u0644 \u0628\u064a\u0646 \u0627\u0644\u0635\u0641\u062d\u0627\u062a" : "Pagination"}
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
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
                    onClick={() => setCurrentPage(page)}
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
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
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
        )}

        {showEmptyState && (
            <div className="text-center py-32 bg-surface dark:bg-surface/80 rounded-[2.5rem] border border-dashed border-border/60 dark:border-border/30 mt-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-bg flex items-center justify-center text-muted">
                        {/* Icon placeholder if needed */}
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                    </div>
                    <p className="text-lg text-muted font-medium">
                        {isSearching
                          ? locale === "ar"
                            ? "\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0628\u062d\u062b."
                            : "No results match your search."
                          : locale === "ar"
                          ? "\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0635\u0631 \u0645\u062a\u0627\u062d\u0629 \u062d\u0627\u0644\u064a\u0627."
                          : "No items found at the moment."}
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
    </>
  );
}
