"use client";

import { useEffect, useState } from "react";
import { Mail, MessageCircle, PhoneCall, X } from "lucide-react";
import type { Locale } from "../data/content";
import { faqContent } from "../data/faqs";
import { isExternalHref, withLocale } from "../lib/locale";

const contactIcons = {
  whatsapp: MessageCircle,
  hotline: PhoneCall,
  email: Mail,
};

function resolveHref(locale: Locale, href?: string) {
  if (!href) return "";
  if (isExternalHref(href)) return href;
  return withLocale(locale, href);
}

export function FloatingContactButton({ locale }: { locale: Locale }) {
  const content = faqContent[locale] ?? faqContent.en;
  const direction = locale === "ar" ? "rtl" : "ltr";
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    if (!isContactOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsContactOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isContactOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsContactOpen(true)}
        aria-label={content.contactButtonLabel}
        title={content.contactButtonLabel}
        style={{ backgroundColor: "#17a2db" }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17a2db]/60"
      >
        <PhoneCall className="h-6 w-6" aria-hidden="true" />
      </button>

      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/60 px-6 backdrop-blur-sm"
          onClick={() => setIsContactOpen(false)}
          role="presentation"
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-3xl border border-border/30 bg-surface/95 shadow-2xl dark:border-border/20 dark:bg-surface/95"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            aria-describedby="contact-dialog-description"
            dir={direction}
          >
            <div className="flex items-start justify-between gap-6 px-6 pb-4 pt-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-primary/80">
                  {content.eyebrow}
                </p>
                <h2
                  id="contact-dialog-title"
                  className="text-2xl font-semibold text-text"
                >
                  {content.contactDialog.title}
                </h2>
                <p
                  id="contact-dialog-description"
                  className="text-sm text-muted"
                >
                  {content.contactDialog.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsContactOpen(false)}
                aria-label={content.contactDialog.closeLabel}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-surface/80 text-text transition hover:-translate-y-0.5 hover:bg-surface dark:border-border/30 dark:bg-surface/80"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 px-6 pb-6">
              {content.contactActions.map((action) => {
                const Icon = contactIcons[action.id] ?? MessageCircle;
                const actionHref = resolveHref(locale, action.href);
                const isWhatsapp = action.id === "whatsapp" && actionHref;
                const isWebLink = actionHref.startsWith("http");
                const value = action.value?.trim();

                const contentBlock = (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-base font-semibold text-text">
                          {action.label}
                        </p>
                        <p className="text-xs text-muted">
                          {action.description}
                        </p>
                      </div>
                    </div>
                    {value && (
                      <p className="text-sm font-semibold text-primary" dir="ltr">
                        {value}
                      </p>
                    )}
                  </>
                );

                if (isWhatsapp) {
                  return (
                    <a
                      key={action.id}
                      href={actionHref}
                      {...(isWebLink
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      onClick={() => setIsContactOpen(false)}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-surface/90 px-4 py-4 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface dark:border-border/20 dark:bg-surface/80"
                    >
                      {contentBlock}
                    </a>
                  );
                }

                return (
                  <div
                    key={action.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-surface/90 px-4 py-4 text-start shadow-sm dark:border-border/20 dark:bg-surface/80"
                  >
                    {contentBlock}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
