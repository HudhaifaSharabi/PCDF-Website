"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Facebook,
  Linkedin,
  Link as LinkIcon,
  MessageCircle,
  Twitter,
} from "lucide-react";
import type { Locale } from "../../../../data/content";

export default function SuccessStoryShare({
  locale,
  title,
}: {
  locale: Locale;
  title: string;
}) {
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setShareUrl(window.location.href);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(title ?? "");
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
  }, [locale, shareUrl, title]);

  const shareLabel = locale === "ar" ? "مشاركة" : "Share";
  const copyLabel = locale === "ar" ? "نسخ الرابط" : "Copy link";
  const copiedLabel = locale === "ar" ? "تم النسخ" : "Copied";
  const canShare = shareUrl.length > 0;

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      return;
    } catch {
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
    <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted">
      <span className="uppercase tracking-[0.3em] text-muted/70">
        {shareLabel}
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {shareLinks.map((link) => (
          <a
            key={link.id}
            href={canShare ? link.href : "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className={`inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/80 px-3 py-2 text-xs font-semibold text-text transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary dark:border-border/20 ${
              canShare ? "" : "pointer-events-none opacity-60"
            }`}
          >
            <link.icon className="h-4 w-4" aria-hidden="true" />
            {link.label}
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopy}
          disabled={!canShare}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/80 px-3 py-2 text-xs font-semibold text-text transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary disabled:pointer-events-none disabled:opacity-60 dark:border-border/20"
        >
          <LinkIcon className="h-4 w-4" aria-hidden="true" />
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
    </div>
  );
}
