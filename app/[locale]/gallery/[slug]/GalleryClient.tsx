"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryAlbum } from "../../../../data/gallery";
import Pagination from "../../../../components/ui/pagination";
import { cn } from "../../../../lib/utils";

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
              <div className="relative h-[min(80vh,820px)] w-full">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  aria-label="Previous image"
                  className={cn(
                    "absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full px-4 py-3 text-lg text-inverse shadow-lg backdrop-blur",
                    hasPrev
                      ? "bg-secondary/70 hover:bg-secondary/90"
                      : "bg-secondary/30 cursor-not-allowed opacity-50"
                  )}
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  aria-label="Next image"
                  className={cn(
                    "absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full px-4 py-3 text-lg text-inverse shadow-lg backdrop-blur",
                    hasNext
                      ? "bg-secondary/70 hover:bg-secondary/90"
                      : "bg-secondary/30 cursor-not-allowed opacity-50"
                  )}
                >
                  ›
                </button>

                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 1100px, 92vw"
                  onClick={() => setZoomed((prev) => !prev)}
                  className={cn(
                    "object-contain transition duration-300 cursor-zoom-in",
                    zoomed && "scale-[1.35] cursor-zoom-out"
                  )}
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 10%, rgb(var(--color-primary-rgb) / 0.18), transparent 55%)",
                  }}
                />
              </div>

              <div className="flex items-center justify-between px-5 py-4 text-xs text-inverse/70">
                <span>{indexLabel ?? ""}</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-inverse/10 px-3 py-1.5 text-inverse/80 hover:bg-inverse/15"
                >
                  إغلاق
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        />
      )}
    </>
  );
}
