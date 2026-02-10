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
}

export function ProjectCard({ item, locale }: ProjectCardProps) {
  // @ts-ignore
  const content = item.content[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  
  // Use item.progress if available, otherwise default to 0 (or fallback if you really want random)
  // Using ?? ensures that if progress is 0, it is used instead of falling back
  const progress = item.progress ?? 0;

  const href = withLocale(locale, `/projects/${item.slug}`);

  return (
    <Link href={href} className="group flex flex-col bg-white dark:bg-surface rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-border/40">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={item.image || "/placeholder.jpg"}
          alt={content.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-text mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {content.title}
        </h3>
        
        {/* Progress Bar */}
        <div className="mb-4">
             <div className="flex justify-between text-xs font-semibold mb-1 text-muted">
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

        <p className="text-muted text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
           {content.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between w-full">
            <span 
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors text-sm font-semibold"
            >
                {locale === "ar" ? "المزيد .." : "More .."}
            </span>
            
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted px-3 py-1 bg-surface rounded-full border border-border/60">
                <Eye size={14} className="text-primary/70" />
                {item.views || 0}
            </span>
        </div>
      </div>
    </Link>
  );
}
