"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnyItem } from "../lib/types";
import { incrementNewsView } from "../app/actions";
import { RelatedBlock } from "./related-block";
import { Sidebar } from "./sidebar";
import { Breadcrumbs } from "./ui/breadcrumbs";
import {
  Calendar,
  CheckCircle2,
  Facebook,
  Linkedin,
  Link as LinkIcon,
  MessageCircle,
  Twitter,
} from "lucide-react";
import { withLocale } from "../lib/locale";

interface DetailPageTemplateProps {
  item: AnyItem;
  locale: "ar" | "en";
}

export function DetailPageTemplate({ item, locale }: DetailPageTemplateProps) {
  // @ts-ignore
  const content = item.content[locale];
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const sectionLabel =
    locale === "ar"
      ? item.type === "news"
        ? "الأخبار"
        : item.type === "project"
        ? "المشاريع"
        : "البرامج"
      : item.type === "news"
      ? "News"
      : item.type === "project"
      ? "Projects"
      : "Programs";
  const sectionHref =
    item.type === "news"
      ? withLocale(locale, "/news")
      : item.type === "project"
      ? withLocale(locale, "/projects")
      : withLocale(locale, "/programs");
  const shareLabel = locale === "ar" ? "مشاركة" : "Share";
  const copyLabel = locale === "ar" ? "نسخ الرابط" : "Copy link";
  const copiedLabel = locale === "ar" ? "تم النسخ" : "Copied";
  const canShare = shareUrl.length > 0;

  const hasIncrementedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setShareUrl(window.location.href);

    if (item.type === "news" && !hasIncrementedRef.current) {
        const storageKey = `viewed_news_${item.slug}`;
        if (!sessionStorage.getItem(storageKey)) {
            hasIncrementedRef.current = true;
            sessionStorage.setItem(storageKey, "true");
            void incrementNewsView(item.slug);
        }
    }
  }, [item.slug, item.type]);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(content?.title ?? "");
    const labels =
      locale === "ar"
        ? {
            facebook: "فيسبوك",
            twitter: "إكس",
            linkedin: "لينكدإن",
            whatsapp: "واتساب",
          }
        : {
            facebook: "Facebook",
            twitter: "X",
            linkedin: "LinkedIn",
            whatsapp: "WhatsApp",
          };
    return [
      {
        id: "facebook",
        label: labels.facebook,
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        icon: Facebook,
      },
      {
        id: "twitter",
        label: labels.twitter,
        href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
        icon: Twitter,
      },
      {
        id: "linkedin",
        label: labels.linkedin,
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        icon: Linkedin,
      },
      {
        id: "whatsapp",
        label: labels.whatsapp,
        href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
        icon: MessageCircle,
      },
    ];
  }, [content?.title, locale, shareUrl]);

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      return;
    } catch {
      // Fallback for older browsers.
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };
  
  return (
    <div className="bg-bg/50 dark:bg-bg min-h-screen pt-28">
        <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Breadcrumbs
          locale={locale}
          items={[{ label: sectionLabel, href: sectionHref }]}
          currentLabel={content.title}
          showCurrent={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Sidebar Area - Moved to Left to match Project Design (lg:order-1) */}
            <div className="lg:col-span-3 order-2 lg:order-1">
                <Sidebar 
                    currentItem={item} 
                    locale={locale} 
                    shareUrl={shareUrl}
                    title={content.title}
                />
            </div>

            {/* Main Content Area - lg:col-span-9 */}
            <article className="lg:col-span-9 order-1 lg:order-2">
                {/* Hero Section */}
                <header className="mb-8">
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted mb-4">
                        <span className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold border border-primary/20">
                            {item.type}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={15} />
                            {item.date}
                        </span>
                         {item.type === 'project' && (
                             // @ts-ignore
                             <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${item.status === 'active' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-surface text-muted border border-border/60'}`}>
                                <CheckCircle2 size={12} />
                                {item.status === 'active' ? (locale === 'ar' ? 'نشط' : 'Active') : (locale === 'ar' ? 'مكتمل' : 'Completed')}
                             </span>
                        )}
                    </div>
                
                    <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-text leading-tight mb-6 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                        {content.title}
                    </h1>

                </header>

                <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/10 dark:shadow-none mb-10 border border-border/60 dark:border-border/20">
                    <Image 
                        src={item.image || "/placeholder.jpg"} 
                        alt={content.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none 
                    prose-headings:font-bold prose-headings:text-text
                    prose-p:text-muted prose-p:leading-relaxed
                    prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-text
                    prose-img:rounded-2xl prose-img:shadow-lg">
                    <div dangerouslySetInnerHTML={{ __html: content.content }} />
                </div>

                {/* Related Cards (Bottom of article) */}
                 {/* @ts-ignore */}
                 <RelatedBlock relatedItems={item.relatedIds} items={item.relatedContent} locale={locale} />
            </article>

        </div>
        </main>
    </div>
  );
}
