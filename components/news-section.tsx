"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { isExternalHref, withLocale } from "../lib/locale";
import type { NewsSection as NewsSectionType } from "../src/lib/server/get-homepage";

export function NewsSection({ data }: { data?: NewsSectionType }) {
  const { direction, language: locale } = useLanguage();

  if (!data || !data.articles || data.articles.length === 0) return null;

  return (
    <section
      id="problem"
      className="relative isolate bg-[#fafafa] dark:bg-surface/50 text-text py-12 sm:py-16"
      dir={direction}
    >
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center mb-8 sm:mb-12"
        >
          <div className="flex items-center gap-6">
            <div className="h-0.5 w-20 sm:w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl" />
            <h2 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
              {data.title || (locale === "ar" ? "الأخبار" : "News")}
            </h2>
            <div className="h-0.5 w-20 sm:w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl" />
          </div>
        </motion.div>

        {/* News Cards Grid: Image + Title + Read More only */}
        <div className="mx-auto grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.articles.map((card, index) => {
            const finalTitle = card.title || "";
            const cardImage = card.image_url?.startsWith("/")
              ? `https://admin.pcfyemen.org${card.image_url}`
              : card.image_url || "/news/0F6A7448.JPG";
            const cardHref = withLocale(locale, `/news/${card.slug}`);

            return (
              <motion.article
                key={card.id || index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-primary/25 bg-surface shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-xl dark:border-blue-900/40 dark:bg-slate-900/90"
                aria-label={finalTitle}
              >
                <Link
                  href={cardHref}
                  className="flex h-full w-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-[2rem]"
                >
                  {/* Image */}
                  <div className="relative h-56 sm:h-60 w-full shrink-0 overflow-hidden bg-bg/60">
                    <Image
                      src={cardImage}
                      alt={finalTitle}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Title + Read More */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6 text-start">
                    <h3
                      className="text-base sm:text-lg font-bold leading-snug text-slate-800 dark:text-slate-100 group-hover:text-brand-primary transition-colors line-clamp-2"
                      title={finalTitle}
                    >
                      {finalTitle}
                    </h3>

                    <div className="mt-auto pt-3 border-t border-border/40 dark:border-white/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-brand-primary transition-colors duration-300 group-hover:text-cyan-500">
                        <span>{locale === "ar" ? "عرض المزيد" : "Read More"}</span>
                        <svg
                          className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 rtl:group-hover:-translate-x-1.5 ltr:group-hover:translate-x-1.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* View All News Button Area */}
        {data.button_text && data.button_link && (
          <div className="mx-auto mt-8 flex w-full justify-center">
            <Link
              href={
                isExternalHref(data.button_link)
                  ? data.button_link
                  : withLocale(locale, data.button_link)
              }
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-brand-primary/30 transition-all hover:scale-105 hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              <span>{data.button_text}</span>
              <svg
                className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
