"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryAlbum } from "../../../../data/gallery";
import Pagination from "../../../../components/ui/pagination";
import { cn } from "../../../../lib/utils";

const PAGE_SIZE = 12;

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

function Lightbox({
  open,
  onClose,
  src,
  alt,
  indexLabel,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  isRtl,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  indexLabel?: string;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  isRtl?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => setMounted(true), []);
  useLockBodyScroll(open);
  useEffect(() => {
    if (!open) setZoomed(false);
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-6"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
        >
          {/* Top Actions */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[10000] flex items-center gap-4 text-white">
            <span className="text-sm font-medium tracking-wide text-white/80" dir="ltr">
              {indexLabel ?? ""}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg hover:bg-white/20 backdrop-blur-md transition-all"
              aria-label="Close lightbox"
            >
              ✕
            </button>
          </div>

          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative flex h-full w-full max-w-[1400px] flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex h-[85vh] w-full items-center justify-center">
              <button
                type="button"
                onClick={isRtl ? onNext : onPrev}
                disabled={isRtl ? !hasNext : !hasPrev}
                aria-label={isRtl ? "Next image" : "Previous image"}
                className={cn(
                  "absolute left-2 sm:left-4 top-1/2 z-10 -translate-y-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full text-3xl text-white shadow-lg backdrop-blur-md transition-all",
                  (isRtl ? hasNext : hasPrev)
                    ? "bg-white/10 hover:bg-white/25 hover:scale-105"
                    : "bg-white/5 cursor-not-allowed opacity-30"
                )}
              >
                ›
              </button>

              <button
                type="button"
                onClick={isRtl ? onPrev : onNext}
                disabled={isRtl ? !hasPrev : !hasNext}
                aria-label={isRtl ? "Previous image" : "Next image"}
                className={cn(
                  "absolute right-2 sm:right-4 top-1/2 z-10 -translate-y-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full text-3xl text-white shadow-lg backdrop-blur-md transition-all",
                  (isRtl ? hasPrev : hasNext)
                    ? "bg-white/10 hover:bg-white/25 hover:scale-105"
                    : "bg-white/5 cursor-not-allowed opacity-30"
                )}
              >
                ‹
              </button>

              <div className="relative flex h-full w-full items-center justify-center px-12 sm:px-20">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="1400px"
                  onClick={() => setZoomed((prev) => !prev)}
                  className={cn(
                    "object-contain transition-transform duration-300 cursor-zoom-in",
                    zoomed && "scale-[1.5] sm:scale-[1.8] cursor-zoom-out"
                  )}
                  priority
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function GalleryClient({
  album,
  locale,
}: {
  album: GalleryAlbum;
  locale: "ar" | "en";
}) {
  const images = useMemo(
    () => (album.images ?? []).filter((img) => img?.src),
    [album.images]
  );
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const hasPrev = openIndex !== null && openIndex > 0;
  const hasNext = openIndex !== null && openIndex < images.length - 1;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(images.length / PAGE_SIZE));
  const pagedImages = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return images.slice(start, start + PAGE_SIZE);
  }, [currentPage, images]);
  const open = openIndex !== null && !!images[openIndex];
  const goPrev = () =>
    setOpenIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
  const goNext = () =>
    setOpenIndex((prev) =>
      prev !== null && prev < images.length - 1 ? prev + 1 : prev
    );

  return (
    <>
      <section className="pb-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {pagedImages.map((img, index) => (
              <button
                key={img.src + index}
                type="button"
                onClick={() => {
                  const realIndex = (currentPage - 1) * PAGE_SIZE + index;
                  setOpenIndex(realIndex);
                }}
                className="group relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card transition hover:-translate-y-1"
                aria-label={img.alt || `image-${index + 1}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 92vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                </div>
              </button>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            locale={locale}
          />
        </div>
      </section>

      {open && images[openIndex!] && (
        <Lightbox
          open={open}
          onClose={() => setOpenIndex(null)}
          src={images[openIndex!].src}
          alt={images[openIndex!].alt}
          indexLabel={`${openIndex! + 1}/${images.length}`}
          onPrev={goPrev}
          onNext={goNext}
          hasPrev={hasPrev}
          hasNext={hasNext}
          isRtl={locale === "ar"}
        />
      )}
    </>
  );
}
