"use client";

import { useEffect, useState } from "react";
import { Mail, PhoneCall, X } from "lucide-react";
import type { Locale } from "../data/content";
import { faqContent } from "../data/faqs";
import { isExternalHref, withLocale } from "../lib/locale";

export function WhatsappIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  );
}

const contactIcons = {
  whatsapp: WhatsappIcon,
  hotline: PhoneCall,
  email: Mail,
};

function resolveHref(locale: Locale, href?: string) {
  if (!href) return "";
  if (isExternalHref(href)) return href;
  return withLocale(locale, href);
}

export function FloatingContactButton({ locale, dynamicContent }: { locale: Locale, dynamicContent?: any }) {
  const defaultContent = faqContent[locale] ?? faqContent.en;
  
  // Merge dynamic content with fallback
  let contactActions = dynamicContent?.contactActions || defaultContent.contactActions;
  
  // Ensure email action exists if email is provided in emailCard
  const dynamicEmail = dynamicContent?.emailCard?.email;
  if (dynamicEmail && !contactActions.some((a: any) => a.id === "email")) {
    contactActions = [
      ...contactActions,
      {
        id: "email",
        label: locale === "ar" ? "البريد الإلكتروني" : "Email",
        description: locale === "ar" ? "راسلنا عبر البريد" : "Send us an email",
        value: dynamicEmail,
        href: `mailto:${dynamicEmail}`
      }
    ];
  }

  const content = {
    contactButtonLabel: dynamicContent?.contactButtonLabel || defaultContent.contactButtonLabel,
    eyebrow: dynamicContent?.eyebrow || defaultContent.eyebrow,
    contactDialog: dynamicContent?.contactDialog || defaultContent.contactDialog,
    contactActions: contactActions,
  };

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
              {content.contactActions.map((action: any) => {
                const Icon = (contactIcons as any)[action.id] ?? WhatsappIcon;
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
