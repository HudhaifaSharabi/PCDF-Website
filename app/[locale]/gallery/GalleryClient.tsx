"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { GalleryAlbum } from "../../../data/gallery";
import { withLocale } from "../../../lib/locale";
import Pagination from "../../../components/ui/pagination";
import { ListPageHeader } from "../../../components/list-page-header";
import { cn } from "../../../lib/utils";
import { EmptyState } from "../../../components/ui/empty-state";
import { PageHero } from "../../../components/page-hero";
import { ArrowLeft, ArrowRight } from "lucide-react";

const PAGE_SIZE = 9;

export default function GalleryClient({
  locale,
  albums,
  title,
  description,
  imageSrc,
}: {
  locale: "ar" | "en";
  albums: GalleryAlbum[];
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

  const filteredAlbums = useMemo(() => {
    if (!normalizedQuery) return albums;
    return albums.filter((album) => {
      const content = album.content[locale];
      const haystack = [
        content.title,
        content.description,
        content.governorate,
        content.sector,
        content.project,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [albums, locale, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredAlbums.length / PAGE_SIZE));
  const pagedAlbums = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredAlbums.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredAlbums]);

  useEffect(() => {
    setCurrentPage(1);
  }, [normalizedQuery, albums.length]);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages));
  }, [totalPages]);

  const isSearching = normalizedQuery.length > 0;
  const showEmptyState = filteredAlbums.length === 0;

  return (
    <>
      <PageHero
        title={title}
        breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
        locale={locale}
        imageSrc={imageSrc || "/A7M00471.jpg"}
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
          resultsCount={filteredAlbums.length}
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
                {pagedAlbums.map((album) => {
                    const content = album.content[locale];
                    const href = withLocale(locale, `/gallery/${album.slug}`);

                    return (
                    <Link
                        key={album.id}
                        href={href}
                        className={cn(
                            "group relative flex w-full flex-col overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 shadow-card transition hover:-translate-y-1",
                            view === "grid" ? "aspect-square" : ""
                        )}
                    >
                        <div className="relative overflow-hidden bg-bg/60">
                        <div className="relative h-48 w-full overflow-hidden sm:h-52 z-10">
                            <Image
                            src={album.cover.src}
                            alt={album.cover.alt}
                            fill
                            sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 92vw"
                            className="object-cover transition duration-700 group-hover:scale-[1.04]"
                            />
                        </div>
                     
                        </div>

                        <div className="flex h-full flex-1 flex-col p-6 pt-5">
                        <h3 className="text-lg font-semibold text-text line-clamp-2 transition-colors group-hover:text-primary">
                            {content.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-muted line-clamp-2">
                            {content.description}
                        </p>

                        <div className="mt-auto pt-4 flex gap-4 items-center justify-between">
                            
                              <div className={cn(
                                "flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-transform duration-300",
                                locale === "ar" ? "group-hover:-translate-x-2" : "group-hover:translate-x-2"
                              )}>
                                <span>{locale === "ar" ? "قراءة المزيد" : "Read more"}</span>
                                {locale === "ar" ? (
                                  <ArrowLeft className="h-4 w-4" />
                                ) : (
                                  <ArrowRight className="h-4 w-4" />
                                )}
                              </div>
                            </div>
                        </div>
                    </Link>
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
