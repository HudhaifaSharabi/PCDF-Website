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
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-secondary"
            aria-hidden="true"
          />
        )}
        <div className="relative w-full md:w-[320px] aspect-video md:aspect-auto overflow-hidden">
          <div className="absolute inset-0 bg-border/60 dark:bg-border animate-pulse" />

          <div
            className={cn(
              "absolute inset-0 opacity-60 md:hidden",
              isNews
                ? "bg-gradient-to-t from-primary/70 via-secondary/30 to-transparent"
                : "bg-gradient-to-t from-secondary/60 to-transparent",
            )}
          />
          
        </div>

        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center relative">
          <div className="flex items-center gap-4 text-xs font-medium text-muted mb-3">
            <span className="flex flex-wrap items-center gap-1.5">
              <Calendar size={14} className="text-primary" />
              <time>{formattedDate}</time>
            </span>
            {!isNews && (
              <>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="flex items-center gap-1.5">
                  <Eye size={14} className="text-primary" />
                  <span>{item.views}</span>
                </span>
              </>
            )}
          </div>

          <h3 className="text-2xl font-bold text-text mb-3 group-hover:text-primary transition-colors">
            <span className="bg-gradient-to-r from-primary to-primary bg-[length:0%_2px] bg-no-repeat bg-left-bottom group-hover:bg-[length:100%_2px] transition-all duration-500 gradient-blue">
              {content.title}
            </span>
          </h3>

          <p className="text-muted mb-6 line-clamp-2 leading-relaxed">
            {content.description}
          </p>

          <div className="mt-auto">
            <span
              className="inline-flex items-center text-sm font-bold text-primary hover:text-primary/80 transition-all group/btn"
            >
              {locale === "ar" ? "اقرأ المزيد" : "Read More"}
              <span
                className={`block transition-transform duration-300 ${isRtl ? "group-hover/btn:-translate-x-1 mr-2" : "group-hover/btn:translate-x-1 ml-2"}`}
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
        "group relative flex flex-col bg-surface dark:bg-surface/80 backdrop-blur-sm border border-border/60 dark:border-border/20 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500 w-full aspect-square",
        isNews &&
          "border-primary/25 bg-gradient-to-br from-primary/5 via-surface to-secondary/5 dark:from-primary/10 dark:via-surface/70 dark:to-secondary/10 hover:shadow-primary/20",
        className,
      )}
    >
      {isNews && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-secondary"
          aria-hidden="true"
        />
      )}
      <div className="relative h-[55%] min-h-[180px] w-full shrink-0 overflow-hidden">
        <div className="absolute inset-0 bg-border/60 dark:bg-border animate-pulse" />
        <NextImage
          src={imageSrc}
          alt={content.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700"
          draggable={false}
        />
        <div
          className={cn(
            "absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-500",
            isNews
              ? "bg-gradient-to-t from-primary/80 via-secondary/40 to-transparent"
              : "bg-gradient-to-t from-secondary/80 via-transparent to-transparent",
          )}
        />

        <div className="absolute top-5 right-5 z-10">
          <div
            className={cn(
              "backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border text-text",
              isNews
                ? "bg-surface/95 dark:bg-surface/90 text-primary border-primary/30"
                : "bg-surface/90 dark:bg-surface/70 border-border/30",
            )}
          >
            {formattedDate}
          </div>
        </div>

        <div className="absolute bottom-5 left-5 right-5 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <span className="inline-flex items-center gap-2 text-inverse/90 text-sm font-medium">
            {locale === "ar" ? "اقرأ المزيد" : "Read More"}
            {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-8 flex-1 flex flex-col relative">
        
        <h3 className="text-xl md:text-2xl font-bold text-text mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
          <span>{content.title}</span>
        </h3>

        <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-2">
          {content.description}
        </p>

        {!isNews && (
          <div
            className={cn(
              "mt-auto pt-6 border-t flex flex-wrap items-center justify-between text-xs text-muted font-medium border-border/60 dark:border-border/20"
            )}
          >
            <span className="flex items-center gap-1.5">
              <Eye size={14} />
              {item.views} {locale === "ar" ? "مشاهدة" : "Views"}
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
    </Link>
  );
}
