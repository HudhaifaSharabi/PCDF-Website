"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { ProjectItem } from "../../lib/types";
import { withLocale } from "../../lib/locale";

interface ProjectCardProps {
  item: ProjectItem;
  locale: "ar" | "en";
  view?: "grid" | "list";
}

export function ProjectCard({ item, locale, view = "grid" }: ProjectCardProps) {
  // @ts-ignore
  const content = item.content[locale];
  const progress = item.progress ?? 0;
  const href = withLocale(locale, `/projects/${item.slug}`);
  const isList = view === "list";

  return (
    <Link
      href={href}
      className={
        isList
          ? "group flex h-full flex-col md:flex-row bg-white dark:bg-surface rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-border/40"
          : "group flex h-full flex-col bg-white dark:bg-surface rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-border/40"
      }
    >
      <div
        className={
          isList
            ? "relative w-full md:w-[300px] lg:w-[340px] shrink-0 aspect-[16/10] md:aspect-auto md:min-h-[220px] overflow-hidden bg-bg/60"
            : "relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-bg/60"
        }
      >
        <Image
          src={item.image || "/placeholder.jpg"}
          alt={content.title}
          fill
          sizes={isList ? "(max-width: 768px) 100vw, 340px" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-3">
        <h3 className="text-base sm:text-lg font-bold leading-snug text-text line-clamp-2 group-hover:text-primary transition-colors" title={content.title}>
          {content.title}
        </h3>
        
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5 text-muted">
            <span>{locale === "ar" ? "نسبة الإنجاز" : "Completion"}</span>
            <span className="text-primary">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-border/40 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-primary rounded-full" 
            />
          </div>
        </div>

        {content.description && (
          <p className="text-muted text-sm leading-relaxed line-clamp-2 flex-1">
            {content.description}
          </p>
        )}
        
        <div className="mt-auto pt-3 border-t border-border/40 dark:border-white/10 flex items-center justify-between gap-2 w-full">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border border-primary/25 text-primary group-hover:bg-primary group-hover:text-white transition-colors text-xs sm:text-sm font-semibold">
            {locale === "ar" ? "عرض المزيد" : "Read More"}
          </span>
          
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted px-3 py-1 bg-bg/60 dark:bg-bg/40 rounded-full border border-border/60">
            <Eye size={14} className="text-primary/70" />
            {item.views || 0}
          </span>
        </div>
      </div>
    </Link>
  );
}
