"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
                    const isList = view === "list";

                    return (
                    <motion.div
                        key={story.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.45, delay: index * 0.05 }}
                        className="h-full"
                    >
                        <Link
                        href={href}
                        className={cn(
                            "group relative flex h-full w-full overflow-hidden rounded-[2rem] border border-border/60 bg-surface/90 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                            isList ? "flex-col md:flex-row" : "flex-col"
                        )}
                        >
                        <div className={cn(
                            "relative shrink-0 overflow-hidden bg-bg/60",
                            isList
                              ? "w-full md:w-[300px] lg:w-[340px] aspect-[16/10] md:aspect-auto md:min-h-[210px]"
                              : "w-full aspect-[16/10]"
                        )}>
                            <Image
                                src={story.image}
                                alt={content.title}
                                fill
                                sizes={isList ? "(max-width: 768px) 100vw, 340px" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                                className="object-cover transition duration-700 group-hover:scale-[1.04]"
                            />
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6 text-start">
                            <div className="space-y-2">
                              <h3 className="text-base sm:text-lg font-bold leading-snug text-text line-clamp-2 transition-colors group-hover:text-primary" title={content.title}>
                              {content.title}
                              </h3>
                              {content.summary && (
                                <p className="text-sm leading-relaxed text-muted line-clamp-2">
                                {content.summary}
                                </p>
                              )}
                            </div>

                            <div className="mt-auto pt-3 border-t border-border/40 dark:border-white/10 flex gap-4 items-center justify-between">
                              <div className={cn(
                                "flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary transition-transform duration-300",
                                locale === "ar" ? "group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5"
                              )}>
                                <span>{locale === "ar" ? "عرض المزيد" : "Read more"}</span>
                                {locale === "ar" ? (
                                  <ArrowLeft className="h-4 w-4" />
                                ) : (
                                  <ArrowRight className="h-4 w-4" />
                                )}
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
