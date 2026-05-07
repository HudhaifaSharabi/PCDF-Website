"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import SuccessStoryShare from "./SuccessStoryShare";
import type { Locale } from "../../../../data/content";
import type {
  SuccessStory,
  SuccessStoryContent,
} from "../../../../data/success-stories";
import { withLocale } from "../../../../lib/locale";

export default function SuccessStoryClient({
  locale,
  item,
  content,
  relatedStories,
}: {
  locale: Locale;
  item: SuccessStory;
  content: SuccessStoryContent;
  relatedStories: SuccessStory[];
}) {
  const attachments = content.attachments ?? [];
  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";

  const hasIncrementedRef = useRef(false);

  useEffect(() => {
    const storageKey = `viewed_story_${item.slug}`;
    const hasViewed = sessionStorage.getItem(storageKey);

    if (item.slug && !hasIncrementedRef.current && !hasViewed) {
      hasIncrementedRef.current = true;
      sessionStorage.setItem(storageKey, "true");
      
      fetch(`https://admin.pcfyemen.org/api/method/simsaar_site.api.track_story_view?story_name=${item.slug}`)
        .catch(err => console.error("Error tracking story view:", err));
    }
  }, [item.slug]);

  return (
    <>
      <section className="pb-16" dir={dir}>
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <article className="rounded-[2.5rem] border border-border/60 bg-surface/80 p-6 shadow-card sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-border/60"
              >
                <Image
                  src={item.image}
                  alt={content.title}
                  fill
                  sizes="(min-width: 1024px) 760px, 92vw"
                  className="object-cover"
                />
              </motion.div>

              <div
                className="prose prose-lg mt-6 max-w-none text-text prose-headings:font-bold prose-headings:text-text prose-p:text-muted prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
                dangerouslySetInnerHTML={{ __html: content.contentHtml }}
              />

              <SuccessStoryShare locale={locale} title={content.title} />
            </article>

            <aside className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] border border-border/60 bg-surface/80 p-6 shadow-card"
              >
                <h2 className="text-base font-semibold text-text">
                  {locale === "ar" ? "بيانات القصة" : "Story details"}
                </h2>
                <div className="mt-4 space-y-3 text-sm text-muted">
                  <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                    <span>{locale === "ar" ? "القطاع" : "Sector"}</span>
                    <span className="font-semibold text-text">
                      {content.sector}
                    </span>
                  </div>
                  <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                    <span>{locale === "ar" ? "المشروع" : "Project"}</span>
                    <span className="font-semibold text-text">
                      {content.project}
                    </span>
                  </div>
                  <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                    <span>{locale === "ar" ? "المحافظة" : "Governorate"}</span>
                    <span className="font-semibold text-text">
                      {content.governorate}
                    </span>
                  </div>
                  <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                    <span>{locale === "ar" ? "التاريخ" : "Date"}</span>
                    <span className="font-semibold text-text">{item.date}</span>
                  </div>
                </div>
              </motion.div>

              {attachments && attachments.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="rounded-[2rem] border border-border/60 bg-surface/80 p-6 shadow-card"
                >
                  <div className="flex items-center gap-2 text-base font-semibold text-text">
                    <FileText className="h-4 w-4 text-primary" />
                    {locale === "ar" ? "الملفات المرفقة" : "Attachments"}
                  </div>

                  <div className="mt-4 space-y-3">
                    {attachments.map((file) => (
                      <a
                        key={file.href + file.label}
                        href={file.href}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-bg/70 px-4 py-3 text-sm font-semibold text-text transition hover:-translate-y-0.5 hover:border-primary/30"
                      >
                        <span className="truncate">{file.label}</span>
                        <Download className="h-4 w-4 text-primary" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-20" dir={dir}>
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className={locale === "ar" ? "text-right" : "text-left"}>
            <h2 className="text-2xl font-semibold text-text sm:text-3xl">
              {locale === "ar" ? "قصص ذات صلة" : "Related stories"}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {locale === "ar"
                ? "قصص أخرى قريبة من نفس القطاعات والمناطق."
                : "More stories from similar sectors and locations."}
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedStories.map((story, index) => {
              const cardContent = story.content[locale];
              const href = withLocale(locale, `/success-stories/${story.slug}`);

              return (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <a
                    href={href}
                    className="group block overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-card transition hover:-translate-y-1"
                  >
                    <div className="relative h-36 w-full overflow-hidden">
                      <Image
                        src={story.image}
                        alt={cardContent.title}
                        fill
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 92vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-semibold text-text">
                        {cardContent.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {cardContent.summary}
                      </p>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
