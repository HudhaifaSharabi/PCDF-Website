"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnyItem } from "../lib/types";
import { getItemById } from "../data/mockData";
import { 
  Link as LinkIcon, 
  Share2, Facebook, Twitter, Linkedin, MessageCircle 
} from "lucide-react";

interface SidebarProps {
  currentItem: AnyItem;
  locale: "ar" | "en";
  shareUrl?: string;
  title?: string;
}

export function Sidebar({ currentItem, locale, shareUrl = "", title = "" }: SidebarProps) {
  const [copied, setCopied] = useState(false);
  const isRtl = locale === 'ar';
  
  const shareLabel = locale === "ar" ? "مشاركة" : "Share";
  const copyLabel = locale === "ar" ? "نسخ الرابط" : "Copy link";
  const copiedLabel = locale === "ar" ? "تم النسخ" : "Copied";
  const canShare = shareUrl.length > 0;

  // 1. Find Context (Parent Items) from relatedIds
  const parentItems = currentItem.relatedIds
    .map(r => getItemById(r.id))
    .filter((i): i is AnyItem => i !== undefined)
    .filter(i => {
       if (currentItem.type === 'news') return i.type === 'project' || i.type === 'program';
       if (currentItem.type === 'project') return i.type === 'program';
       return false;
    });

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
       const textarea = document.createElement("textarea");
       textarea.value = shareUrl;
       textarea.style.position = "fixed";
       textarea.style.opacity = "0";
       document.body.appendChild(textarea);
       textarea.select();
       document.execCommand("copy");
       document.body.removeChild(textarea);
       setCopied(true);
    }
  };

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(title);
    const labels = locale === "ar"
        ? { facebook: "فيسبوك", twitter: "إكس", linkedin: "لينكدإن", whatsapp: "واتساب" }
        : { facebook: "Facebook", twitter: "X", linkedin: "LinkedIn", whatsapp: "WhatsApp" };
    return [
      { id: "facebook", label: labels.facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, icon: Facebook },
      { id: "twitter", label: labels.twitter, href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, icon: Twitter },
      { id: "linkedin", label: labels.linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, icon: Linkedin },
      { id: "whatsapp", label: labels.whatsapp, href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`, icon: MessageCircle },
    ];
  }, [title, locale, shareUrl]);

  return (
    <aside className="space-y-6 sticky top-32">
      {/* Context Widget */}
      {parentItems.length > 0 && (
        <div className="bg-surface border border-border/60 rounded-3xl p-6 shadow-sm">
           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-text">
              <LinkIcon size={18} className="text-primary" />
              {locale === 'ar' ? 'ضمن سياق' : 'Related Context'}
           </h3>
           <div className="space-y-4">
              {parentItems.map(item => {
                  // @ts-ignore
                  const itemTitle = item.content[locale].title;
                  const link = `/${locale}/${item.type === 'news' ? 'news' : item.type + 's'}/${item.slug || item.id}`;
                  
                  return (
                      <Link key={item.id} href={link} className="block group">
                          <div className="flex gap-3 items-start">
                              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-border/40">
                                  <Image src={item.image} alt={itemTitle} fill className="object-cover group-hover:scale-110 transition-transform" />
                              </div>
                              <div>
                                  <span className="text-[10px] uppercase font-bold text-primary mb-1 block">{item.type}</span>
                                  <h4 className="text-sm font-semibold text-text leading-snug group-hover:text-primary transition-colors">
                                      {itemTitle}
                                  </h4>
                              </div>
                          </div>
                      </Link>
                  )
              })}
           </div>
        </div>
      )}

      {/* Share Widget (Replaces Trending) */}
      <div className="bg-surface border border-border/60 rounded-3xl p-6 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-text">{shareLabel}</h3>
              <Share2 size={16} className="text-muted" />
           </div>
           <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                  {shareLinks.map((link) => (
                      <a
                          key={link.id}
                          href={canShare ? link.href : "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                          className={`flex items-center justify-center w-10 h-10 rounded-full border border-border/60 bg-surface text-muted transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary ${
                              canShare ? "" : "pointer-events-none opacity-60"
                          }`}
                      >
                          <link.icon size={18} />
                      </a>
                  ))}
              </div>
              <button
                  onClick={handleCopy}
                  className="w-full flex items-center justify-center gap-2 bg-bg hover:bg-border/20 border border-border rounded-xl py-2.5 text-xs font-semibold text-muted transition-colors"
              >
                  <LinkIcon size={14} />
                  {copied ? copiedLabel : copyLabel}
              </button>
           </div>
      </div>
    </aside>
  );
}
