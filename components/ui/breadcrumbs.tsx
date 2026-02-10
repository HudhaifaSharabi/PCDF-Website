"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home, ChevronLeft } from "lucide-react";
import { cn } from "../../lib/utils";
import { isLocale } from "../../lib/locale";

interface BreadcrumbsProps {
  items?: { label: string; href: string }[]; // Optional manual override
  currentLabel?: string; // To replace the last segment (e.g., dynamic title)
  showCurrent?: boolean;
  locale: "ar" | "en";
}

const translations = {
  ar: {
    home: "الرئيسية",
    news: "الأخبار",
    projects: "المشاريع",
    programs: "البرامج",
    project: "المشاريع", // fallback if singular path used
    program: "البرامج",
    "success-stories": "قصص النجاح",
    gallery: "معرض الصور",
  },
  en: {
    home: "Home",
    news: "News",
    projects: "Projects",
    programs: "Programs",
    project: "Projects",
    program: "Programs",
    "success-stories": "Success Stories",
    gallery: "Gallery",
  },
};

export function Breadcrumbs({
  items,
  currentLabel,
  showCurrent = true,
  locale,
}: BreadcrumbsProps) {
  const pathname = usePathname();
  const t = translations[locale];
  const isRtl = locale === 'ar';
  const Separator = isRtl ? ChevronLeft : ChevronRight;

  let crumbs = items;

  if (!crumbs) {
    // Robust segment parsing
    const segments = pathname.split("/").filter((s) => s !== "");
    
    // Remove locale if present at start
    const cleanSegments = (segments.length > 0 && isLocale(segments[0])) 
        ? segments.slice(1) 
        : segments;

    crumbs = cleanSegments.map((segment, index) => {
      // Reconstruct path: /locale/segment1/segment2...
      const href = `/${locale}/${cleanSegments.slice(0, index + 1).join("/")}`;
      
      // Label mapping
      let label = segment;
      // Try exact match
      if (t[segment as keyof typeof t]) {
         label = t[segment as keyof typeof t];
      } else {
         // Try singular/plural heuristics or fallback to formatted slug
         label = segment.replace(/-/g, " ");
         // Capitalize first letter
         label = label.charAt(0).toUpperCase() + label.slice(1);
      }

      return {
        label,
        href,
        isLast: index === cleanSegments.length - 1,
      };
    }).map((crumb, index, arr) => {
      if (index === arr.length - 1 && currentLabel && showCurrent) {
        return { ...crumb, label: currentLabel };
      }
      return crumb;
    });
  } else if (items) {
    crumbs = items.slice();
    if (showCurrent && currentLabel) {
      crumbs.push({ label: currentLabel, href: pathname });
    }
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center text-sm font-medium gap-2">
        <li>
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1 text-on-primary transition-colors bg-gradient-to-l from-secondary to-primary px-3 py-1.5 rounded-lg shadow-sm hover:opacity-90"
          >
            <Home className="w-4 h-4" />
            <span className="sr-only">{t.home}</span>
           {/* Display 'Home' text for clarity if needed, but icon is standard */}
           <span className="hidden md:inline-block">{t.home}</span>
         </Link>
        </li>
        
        {crumbs?.map((crumb: any, index) => {
          const isLast = index === crumbs.length - 1;
          return (
          <li key={crumb.href} className="flex items-center gap-2">
            <Separator className={cn("w-4 h-4 text-border")} />
            
            {isLast ? (
              <span className="text-primary font-bold bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20 truncate max-w-[200px] md:max-w-xs">
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-muted hover:text-primary transition-colors hover:underline hover:underline-offset-4 px-1"
              >
                {crumb.label}
              </Link>
            )}
          </li>
        )})}
      </ol>
    </nav>
  );
}
