"use client";

import { useEffect, useMemo, useState } from "react";
import type { DocumentItem } from "../../../data/documents";
import type { DocumentFilter } from "../../../src/lib/server/get-documents";
import { Download } from "lucide-react";
import { cn } from "../../../lib/utils";
import Pagination from "../../../components/ui/pagination";
import { ListPageHeader } from "../../../components/list-page-header";
import { PageHero } from "../../../components/page-hero";

const PAGE_SIZE = 9;

export default function DocumentClient({
  locale,
  items,
  filters,
  title,
  description,
}: {
  locale: "ar" | "en";
  items: DocumentItem[];
  filters?: DocumentFilter[];
  title: string;
  description?: string;
}) {
  const categories = useMemo(() => {
    if (filters?.length) {
      return [
        { key: "all", ar: "\u0627\u0644\u0643\u0644", en: "All" },
        ...filters.map((filter) => ({
          key: filter.key,
          ar: filter.label,
          en: filter.label,
        })),
      ];
    }
    const map = new Map<string, { key: string; ar: string; en: string }>();
    items.forEach((doc) => {
      map.set(doc.category.key, {
        key: doc.category.key,
        ar: doc.category.ar,
        en: doc.category.en,
      });
    });
    return [
      { key: "all", ar: "\u0627\u0644\u0643\u0644", en: "All" },
      ...Array.from(map.values()),
    ];
  }, [items, filters]);

  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredByCategory =
    active === "all"
      ? items
      : items.filter((doc) => doc.category.key === active);

  const filteredDocs = useMemo(() => {
    if (!normalizedQuery) return filteredByCategory;
    return filteredByCategory.filter((doc) => {
      const titleText = locale === "ar" ? doc.title.ar : doc.title.en;
      const descText = doc.description
        ? locale === "ar"
          ? doc.description.ar
          : doc.description.en
        : "";
      const categoryText = locale === "ar" ? doc.category.ar : doc.category.en;
      const haystack = `${titleText} ${descText} ${categoryText}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [filteredByCategory, normalizedQuery, locale]);

  const totalPages = Math.max(1, Math.ceil(filteredDocs.length / PAGE_SIZE));
  const pagedDocs = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredDocs.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredDocs]);

  useEffect(() => {
    setCurrentPage(1);
  }, [normalizedQuery, active, items.length]);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages));
  }, [totalPages]);

  return (
    <>
      <PageHero
        title={title}
        breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
        locale={locale}
        imageSrc="/A7M00471.jpg"
        breadcrumbs={[{ label: title }]}
      />
      <div className="bg-bg/50 dark:bg-bg min-h-screen pt-12">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <ListPageHeader
          locale={locale}
          title={title}
          description={description}
          view={view}
          setView={setView}
          query={query}
          setQuery={setQuery}
          resultsCount={filteredDocs.length}
        />

        <div className="mb-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => {
                setActive(cat.key);
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition",
                active === cat.key
                  ? "bg-primary text-on-primary shadow-card"
                  : "border border-border/60 bg-surface/80 text-muted hover:-translate-y-0.5 hover:border-primary/40 hover:text-text",
              )}
            >
              {locale === "ar" ? cat.ar : cat.en}
            </button>
          ))}
        </div>

        <div
          className={cn(
            view === "grid"
              ? "grid gap-8 md:grid-cols-2"
              : "flex flex-col gap-8 max-w-5xl mx-auto",
          )}
        >
          {pagedDocs.map((doc) => (
            <article
              key={doc.id}
              className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-6 shadow-card transition hover:-translate-y-1"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 15% 10%, rgb(var(--color-primary-rgb) / 0.12), transparent 55%), radial-gradient(circle at 85% 20%, rgb(var(--color-secondary-rgb) / 0.12), transparent 60%)",
                }}
              />
              <div className="relative -mx-6 -mt-6 h-12 bg-gradient-to-l from-secondary to-primary">
                <div className="absolute inset-0 opacity-60 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0%,transparent_55%)]" />
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35)_0%,transparent_60%)]" />
              </div>

              {doc.thumbnail ? (
                <div className="relative mt-4 h-40 w-full overflow-hidden rounded-2xl bg-surface/60">
                  <img
                    src={doc.thumbnail}
                    alt={locale === "ar" ? doc.title.ar : doc.title.en}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : null}

              <div className="relative mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-primary/80">
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-primary">
                  {locale === "ar" ? doc.category.ar : doc.category.en}
                </span>
                {doc.date && (
                  <span className="rounded-full border border-border/60 bg-bg/70 px-3 py-1 text-muted">
                    {doc.date}
                  </span>
                )}
              </div>

              <h2 className="relative mt-4 text-xl font-semibold text-text">
                {locale === "ar" ? doc.title.ar : doc.title.en}
              </h2>
              {doc.description && (
                <p className="relative mt-2 text-sm leading-7 text-muted">
                  {locale === "ar" ? doc.description.ar : doc.description.en}
                </p>
              )}

              <div className="relative mt-4 flex items-center justify-between gap-3 text-xs text-muted">
                <a
                  href={doc.fileUrl}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-on-primary shadow-card transition hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  {locale === "ar"
                    ? "\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0644\u0641"
                    : "Download"}
                </a>
              </div>
            </article>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          locale={locale}
        />
      </div>
    </div>
    </>
  );
}
