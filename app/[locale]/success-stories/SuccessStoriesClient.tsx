"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Locale } from "../../../data/content";
import type { SuccessStory } from "../../../data/success-stories";
import { withLocale } from "../../../lib/locale";
import Pagination from "../../../components/ui/pagination";
import { ListPageHeader } from "../../../components/list-page-header";
import { cn } from "../../../lib/utils";
import { EmptyState } from "../../../components/ui/empty-state";
import { PageHero } from "../../../components/page-hero";

const PAGE_SIZE = 9;

export default function SuccessStoriesClient({
  locale,
  stories,
  title,
  description,
  imageSrc,
}: {
  locale: Locale;
  stories: SuccessStory[];
  title: string;
  description?: string;
  imageSrc?: string;
}) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState(initialQuery);
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedQuery = query.trim().toLowerCase();
  
  const filteredStories = useMemo(() => {
    if (!normalizedQuery) return stories;
    return stories.filter((story) => {
      const content = story.content[locale];
      const haystack = [
        content.title,
        content.summary,
        content.governorate,
        content.sector,
        content.project,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [stories, locale, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredStories.length / PAGE_SIZE));
  const pagedStories = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredStories.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredStories]);

  useEffect(() => {
    setCurrentPage(1);
  }, [normalizedQuery, stories.length]);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages));
  }, [totalPages]);

  const isSearching = normalizedQuery.length > 0;
  const showEmptyState = filteredStories.length === 0;

  return (
    <>
      <PageHero
        title={title}
        breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
        locale={locale}
        imageSrc={imageSrc || "/pcf-human-stories.jpg"}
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
          resultsCount={filteredStories.length}
          imageSrc={imageSrc}
        />

        {showEmptyState ? (
            <EmptyState locale={locale} isSearching={isSearching} />
        ) : (
            <>
                <div
                className={cn(
                    view === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    : "flex flex-col gap-8 max-w-5xl mx-auto"
                )}
                >
                {pagedStories.map((story, index) => {
                    const content = story.content[locale];
                    const href = withLocale(locale, `/success-stories/${story.slug}`);

                    return (
                    <motion.div
                        key={story.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.45, delay: index * 0.05 }}
                    >
                        <Link
                        href={href}
                        className={cn(
                            "group relative flex w-full flex-col overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 shadow-card transition hover:-translate-y-1",
                            view === "grid" ? "aspect-square" : ""
                        )}
                        >
                        <div
                            className="pointer-events-none absolute inset-0 opacity-70"
                            aria-hidden="true"
                            style={{
                            background:
                                "radial-gradient(circle at 15% 10%, rgb(var(--color-primary-rgb) / 0.14), transparent 55%), radial-gradient(circle at 85% 20%, rgb(var(--color-secondary-rgb) / 0.12), transparent 60%)",
                            }}
                        />
                        <div className="relative h-12 w-full bg-gradient-to-l from-secondary to-primary">
                            <div className="absolute inset-0 opacity-60 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0%,transparent_55%)]" />
                            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35)_0%,transparent_60%)]" />
                        </div>

                        <div className="relative mx-6 -mt-8 overflow-hidden rounded-3xl border border-border/60 bg-bg/60 shadow-card ring-1 ring-primary/10">
                            <div className="relative h-48 w-full overflow-hidden sm:h-52">
                            <Image
                                src={story.image}
                                alt={content.title}
                                fill
                                sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 92vw"
                                className="object-cover transition duration-700 group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                            </div>
                            <div className="absolute bottom-3 start-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-text shadow-sm">
                            {content.governorate}
                            </div>
                        </div>

                        <div className="flex h-full flex-1 flex-col p-6 pt-5">
                            <h3 className="text-lg font-semibold text-text line-clamp-2">
                            {content.title}
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-muted line-clamp-2">
                            {content.summary}
                            </p>

                            <div className="mt-auto pt-4">
                            <div className="flex flex-wrap gap-2 text-xs font-semibold">
                                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-primary">
                                {content.sector}
                                </span>
                                <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-secondary">
                                {content.project}
                                </span>
                            </div>
                            </div>
                        </div>
                        </Link>
                    </motion.div>
                    );
                })}
                </div>

                <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                locale={locale}
                />
            </>
        )}
      </div>
    </div>
    </>
  );
}
