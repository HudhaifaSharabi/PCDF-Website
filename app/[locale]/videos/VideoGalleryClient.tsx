"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { VideoItem } from "../../../data/video-gallery";
import Pagination from "../../../components/ui/pagination";
import { ListPageHeader } from "../../../components/list-page-header";
import { cn } from "../../../lib/utils";
import { PageHero } from "../../../components/page-hero";

const PAGE_SIZE = 9;

function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

function VideoModal({
  open,
  onClose,
  videoId,
  title,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  videoId: string;
  title: string;
  locale: "ar" | "en";
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useLockBodyScroll(open);

  if (!mounted) return null;

  const src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-secondary/70 backdrop-blur-sm p-4"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-[1100px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border/30 bg-secondary/40 shadow-2xl">
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={src}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4 text-xs text-inverse/80">
                <span className="truncate">{title}</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-inverse/10 px-3 py-1.5 text-inverse/80 hover:bg-inverse/15"
                >
                  {locale === "ar" ? "إغلاق" : "Close"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function VideoGalleryClient({
  locale,
  videos,
  title,
  description,
}: {
  locale: "ar" | "en";
  videos: VideoItem[];
  title: string;
  description?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedQuery = query.trim().toLowerCase();
  const active = useMemo(
    () => videos.find((video) => video.id === openId) ?? null,
    [openId, videos]
  );

  const filteredVideos = useMemo(() => {
    if (!normalizedQuery) return videos;
    return videos.filter((video) => {
      const titleText = video.title[locale] ?? "";
      const descriptionText = video.description?.[locale] ?? "";
      const haystack = `${titleText} ${descriptionText}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [videos, locale, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / PAGE_SIZE));
  const pagedVideos = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredVideos.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredVideos]);

  useEffect(() => {
    setCurrentPage(1);
  }, [normalizedQuery, videos.length]);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages));
  }, [totalPages]);
  const aboutCrumbLabel = locale === "ar" ? "عن المؤسسة" : "About";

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
          resultsCount={filteredVideos.length}
        />

        <div
          className={cn(
            view === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "flex flex-col gap-8 max-w-5xl mx-auto"
          )}
        >
          {pagedVideos.map((video, index) => {
            const videoTitle = video.title[locale];
            const descriptionText = video.description?.[locale];
            const thumb = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
            const isList = view === "list";

            return (
              <motion.button
                key={video.id}
                type="button"
                onClick={() => setOpenId(video.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={cn(
                  "group flex h-full w-full overflow-hidden rounded-[2rem] border border-border/60 bg-surface/90 text-start shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  isList ? "flex-col md:flex-row" : "flex-col"
                )}
              >
                <div className={cn(
                  "relative shrink-0 overflow-hidden bg-bg/60",
                  isList ? "w-full md:w-[300px] lg:w-[340px]" : "w-full"
                )}>
                  <div className="relative aspect-video w-full overflow-hidden z-10">
                    <Image
                      src={thumb}
                      alt={videoTitle}
                      fill
                      sizes={isList ? "(max-width: 768px) 100vw, 340px" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/25 transition-colors z-20">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-primary shadow-md transition-transform duration-300 group-hover:scale-110">
                        <svg viewBox="0 0 24 24" className="h-6 w-6">
                          <path fill="currentColor" d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-center gap-2 p-5 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold leading-snug text-text line-clamp-2 transition-colors group-hover:text-primary" title={videoTitle}>
                    {videoTitle}
                  </h3>
                  {descriptionText && (
                    <p className="text-sm leading-relaxed text-muted line-clamp-2">
                      {descriptionText}
                    </p>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          locale={locale}
        />
      </div>

      {active && (
        <VideoModal
          open={!!active}
          onClose={() => setOpenId(null)}
          videoId={active.youtubeId}
          title={active.title[locale]}
          locale={locale}
        />
      )}
    </div>
    </>
  );
}
