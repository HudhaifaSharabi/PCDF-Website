"use client";

import { useEffect, useMemo, useState } from "react";
import type { JobPosting } from "../../../data/jobs";
import Pagination from "../../../components/ui/pagination";
import { ListPageHeader } from "../../../components/list-page-header";
import { EmptyState } from "../../../components/ui/empty-state";
import { cn } from "../../../lib/utils";
import { PageHero } from "../../../components/page-hero";

const PAGE_SIZE = 9;

export default function JobsClient({
  locale,
  jobs,
  title,
  description,
}: {
  locale: "ar" | "en";
  jobs: JobPosting[];
  title: string;
  description?: string;
}) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredJobs = useMemo(() => {
    if (!normalizedQuery) return jobs;
    return jobs.filter((job) => {
      const haystack = [
        job.title[locale],
        job.summary[locale],
        job.department[locale],
        job.location[locale],
        job.type[locale],
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [jobs, locale, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const pagedJobs = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredJobs.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredJobs]);

  useEffect(() => {
    setCurrentPage(1);
  }, [normalizedQuery, jobs.length]);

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
          resultsCount={filteredJobs.length}
        />

        {filteredJobs.length === 0 ? (
          <EmptyState locale={locale} isSearching={query.length > 0} />
        ) : (
          <>
            <div
              className={cn(
                view === "grid"
                  ? "grid gap-8 md:grid-cols-2"
                  : "flex flex-col gap-8 max-w-5xl mx-auto"
              )}
            >
              {pagedJobs.map((job) => (
                <article
                  key={job.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border/60 bg-surface/90 p-5 sm:p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative flex flex-wrap items-center gap-2 text-xs font-semibold text-primary/80">
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-primary">
                      {job.department[locale]}
                    </span>
                    <span className="rounded-full border border-border/60 bg-bg/70 px-3 py-1 text-muted">
                      {job.location[locale]}
                    </span>
                    <span className="rounded-full border border-border/60 bg-bg/70 px-3 py-1 text-muted">
                      {job.type[locale]}
                    </span>
                  </div>

                  <h2 className="relative mt-3.5 text-base sm:text-lg font-bold leading-snug text-text line-clamp-2">
                    {job.title[locale]}
                  </h2>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {job.summary[locale]}
                  </p>

                  <div className="relative mt-auto pt-4 border-t border-border/40 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                    {job.deadline && (
                      <span>
                        {locale === "ar"
                          ? "\u0622\u062e\u0631 \u0645\u0648\u0639\u062f:"
                          : "Deadline:"}{" "}
                        {job.deadline}
                      </span>
                    )}
                    <a
                      href={`mailto:${job.applyEmail}?subject=${encodeURIComponent(
                        job.title[locale]
                      )}`}
                      className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-card transition hover:-translate-y-0.5"
                    >
                      {locale === "ar" ? "\u0642\u062f\u0651\u0645 \u0627\u0644\u0622\u0646" : "Apply now"}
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
          </>
        )}

        {/* <div className="mt-10 rounded-[2.5rem] border border-border/60 bg-surface/80 p-8 text-sm text-muted shadow-card">
          <p className="text-text font-semibold">
            {locale === "ar"
              ? "\u0644\u0645 \u062a\u062c\u062f \u0648\u0638\u064a\u0641\u0629 \u0645\u0646\u0627\u0633\u0628\u0629\u061f"
              : "Didn't find a role?"}
          </p>
          <p className="mt-2">
            {locale === "ar"
              ? "\u0623\u0631\u0633\u0644 \u0633\u064a\u0631\u062a\u0643 \u0627\u0644\u0630\u0627\u062a\u064a\u0629 \u0648\u0633\u0646\u0639\u0648\u062f \u0625\u0644\u064a\u0643 \u0639\u0646\u062f \u062a\u0648\u0641\u0631 \u0641\u0631\u0635\u0629 \u0645\u0646\u0627\u0633\u0628\u0629."
              : "Send your CV and we will contact you when a role opens."}
          </p>
          <a
            href="mailto:jobs@pcfyemen.org"
            className="mt-4 inline-flex items-center justify-center rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/10"
          >
            {locale === "ar" ? "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0633\u064a\u0631\u0629 \u0627\u0644\u0630\u0627\u062a\u064a\u0629" : "Send CV"}
          </a>
        </div> */}
      </div>
    </div>
    </>
  );
}
