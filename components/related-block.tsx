"use client";

import { RelatedItem } from "../lib/types";
import { getItemsByIds } from "../data/mockData";
import { ItemCard } from "./item-card";

interface RelatedBlockProps {
  relatedItems?: RelatedItem[]; // Legacy/Mock IDs
  items?: any[]; // Full objects directly passed
  locale: "ar" | "en";
}

export function RelatedBlock({ relatedItems, items, locale }: RelatedBlockProps) {
  // Use passed items if available, otherwise fallback to mock retrieval
  let displayItems: any[] = items || [];
  
  if (displayItems.length === 0 && relatedItems && relatedItems.length > 0) {
      displayItems = getItemsByIds(relatedItems.map((r) => r.id));
  }

  if (!displayItems || displayItems.length === 0) return null;

  const title = locale === "ar" ? "أخبار ذات صلة" : "Related News";

  return (
    <section className="py-10 border-t border-border/60 dark:border-border/30 mt-12 bg-bg/50 dark:bg-bg/70 rounded-3xl p-5 sm:p-8">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-text px-1">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {displayItems.map((item) => (
          <ItemCard key={item.id} item={item} view="grid" locale={locale} />
        ))}
      </div>
    </section>
  );
}
