"use client";

import Link from "next/link";
import NextImage from "next/image";
import { Calendar, ArrowRight, ArrowLeft, Eye } from "lucide-react";
import { cn } from "../lib/utils";
import { AnyItem } from "../lib/types";

interface ItemCardProps {
  item: AnyItem;
  view?: "grid" | "list";
  locale: "ar" | "en";
  className?: string; // Additional classes
}

export function ItemCard({
  item,
  view = "grid",
  locale,
  className,
}: ItemCardProps) {
  // @ts-ignore
  const content = item.content[locale];
  const isRtl = locale === "ar";
  const isNews = item.type === "news";
  const imageSrc = item.image || "/logo-light.png";

  const sectionMap: Record<string, string> = {
    news: "news",
    project: "projects",
    program: "programs",
  };
  const linkHref = `/${locale}/${sectionMap[item.type]}/${item.slug || item.id}`;

  const parsedDate = new Date(item.date);
  const formattedDate = isNaN(parsedDate.getTime()) 
    ? item.date 
    : new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(parsedDate);

  if (view === "list") {
    return (
      <Link href={linkHref}
        className={cn(
          "group relative flex flex-col md:flex-row bg-surface dark:bg-surface/80 backdrop-blur-sm border border-border/60 dark:border-border/20 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-primary/5 transition-all duration-500",
          isNews &&
            "border-primary/25 bg-gradient-to-br from-primary/5 via-surface to-secondary/5 dark:from-primary/10 dark:via-surface/70 dark:to-secondary/10 hover:shadow-primary/20",
          className,
        )}
      >
        {isNews && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-primary to-secondary"
            aria-hidden="true"
          />
        )}
        <div className="relative w-full md:w-[300px] lg:w-[340px] shrink-0 aspect-[16/10] md:aspect-auto md:min-h-[210px] overflow-hidden bg-bg/60">
          <NextImage
            src={imageSrc}
            alt={content.title}
            fill
            sizes="(max-width: 768px) 100vw, 340px"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            draggable={false}
          />
          <div
            className={cn(
              "absolute inset-0 opacity-40 md:hidden",
              isNews
                ? "bg-gradient-to-t from-primary/60 via-secondary/20 to-transparent"
                : "bg-gradient-to-t from-secondary/50 to-transparent",
            )}
          />
        </div>

        <div className="flex-1 p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-3 relative">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted mb-2.5">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-primary shrink-0" />
                <time>{formattedDate}</time>
              </span>
              {!isNews && (
                <>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="flex items-center gap-1.5">
                    <Eye size={14} className="text-primary shrink-0" />
                    <span>{item.views}</span>
                  </span>
                </>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-text mb-2.5 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {content.title}
            </h3>

            {content.description && (
              <p className="text-sm text-muted line-clamp-2 leading-relaxed">
                {content.description}
              </p>
            )}
          </div>

          <div className="mt-auto pt-3 border-t border-border/40 dark:border-white/10">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-primary/80 transition-all">
              <span>{locale === "ar" ? "عرض المزيد" : "Read More"}</span>
              <span
                className={cn(
                  "inline-flex transition-transform duration-300",
                  isRtl ? "group-hover:-translate-x-1" : "group-hover:translate-x-1",
                )}
              >
                {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </span>
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Grid View (Premium Card)
  return (
    <Link href={linkHref}
      className={cn(
        "group relative flex h-full w-full flex-col bg-surface dark:bg-surface/80 backdrop-blur-sm border border-border/60 dark:border-border/20 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500",
        isNews &&
          "border-primary/25 bg-gradient-to-br from-primary/5 via-surface to-secondary/5 dark:from-primary/10 dark:via-surface/70 dark:to-secondary/10 hover:shadow-primary/20",
        className,
      )}
    >
      {isNews && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-primary to-secondary"
          aria-hidden="true"
        />
      )}
      <div className="relative h-52 sm:h-56 w-full shrink-0 overflow-hidden bg-bg/60">
        <NextImage
          src={imageSrc}
          alt={content.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          draggable={false}
        />
        <div
          className={cn(
            "absolute inset-0 opacity-60 group-hover:opacity-75 transition-opacity duration-500",
            isNews
              ? "bg-gradient-to-t from-black/40 via-transparent to-transparent"
              : "bg-gradient-to-t from-secondary/60 via-transparent to-transparent",
          )}
        />

        {!isNews && formattedDate && (
          <div className="absolute top-3.5 rtl:right-3.5 ltr:left-3.5 z-10">
            <div className="backdrop-blur-md text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-md border text-text bg-surface/90 dark:bg-slate-900/80 border-border/30">
              {formattedDate}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-5 text-start relative">
        <div className="space-y-2">
          <h3
            className="text-base sm:text-lg font-bold text-text group-hover:text-primary transition-colors line-clamp-2 leading-snug"
            title={content.title}
          >
            {content.title}
          </h3>

          {!isNews && content.description && (
            <p className="text-muted text-sm leading-relaxed line-clamp-2">
              {content.description}
            </p>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-border/40 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-bold text-primary">
            <span>{locale === "ar" ? "عرض المزيد" : "Read More"}</span>
            <span
              className={cn(
                "inline-flex transition-transform duration-300",
                isRtl ? "group-hover:-translate-x-1" : "group-hover:translate-x-1",
              )}
            >
              {isRtl ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
            </span>
          </span>

          {!isNews && (
            <div className="flex items-center gap-2 text-xs text-muted font-medium">
              <span className="flex items-center gap-1">
                <Eye size={14} />
                {item.views}
              </span>
              {item.type === "project" && (
                // @ts-ignore
                <span
                  className={`px-2 py-0.5 rounded-full ${item.status === "active" ? "bg-primary/10 text-primary border border-primary/20" : "bg-surface text-muted border border-border/60"}`}
                >
                  {item.status === "active"
                    ? locale === "ar"
                      ? "نشط"
                      : "Active"
                    : locale === "ar"
                      ? "مكتمل"
                      : "Completed"}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
