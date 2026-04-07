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
}: {
  open: boolean;
  onClose: () => void;
  videoId: string;
  title: string;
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
                  \u0625\u063a\u0644\u0627\u0642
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

            return (
              <motion.button
                key={video.id}
                type="button"
                onClick={() => setOpenId(video.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 text-start shadow-card transition hover:-translate-y-1"
              >
                <div className="relative h-12 w-full bg-gradient-to-l from-secondary to-primary">
                  <div className="absolute inset-0 opacity-60 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0%,transparent_55%)]" />
                  <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35)_0%,transparent_60%)]" />
                </div>

                <div className="relative mx-6 -mt-8 overflow-hidden rounded-3xl border border-border/60 bg-bg/60 shadow-card">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={thumb}
                      alt={videoTitle}
                      fill
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 92vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary shadow-md">
                        <svg viewBox="0 0 24 24" className="h-6 w-6">
                          <path fill="currentColor" d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-text line-clamp-2">
                    {videoTitle}
                  </h3>
                  {descriptionText && (
                    <p className="mt-2 text-sm leading-7 text-muted line-clamp-2">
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
        />
      )}
    </div>
    </>
  );
}
