import type { Metadata } from "next";
import { Mail, MessageCircle, PhoneCall, MapPin, Clock } from "lucide-react";
import type { Locale } from "../../../data/content";
// import { faqContent } from "../../../data/faqs";
import { getFaqContent } from "../../../src/lib/server/get-faqs";
import { Breadcrumbs } from "../../../components/ui/breadcrumbs";
import { defaultLocale, isLocale, isExternalHref, withLocale } from "../../../lib/locale";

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

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const content = await getFaqContent(locale as Locale);
  
  const title = content.title || (locale === "ar" ? "تواصل معنا | PCF" : "Contact Us | PCF");
  const description = content.description || (
    locale === "ar"
      ? "قنوات التواصل الرسمية مع PCF."
      : "Official contact channels for PCF."
  );

  return { title, description };
}

export default async function ContactPage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? (params.locale as Locale) : defaultLocale;
  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const content = await getFaqContent(locale);

  const title = content.title || (locale === "ar" ? "تواصل معنا" : "Contact us");
  const description = content.description || (
    locale === "ar"
      ? "اختر القناة الأنسب للتواصل، ونرد خلال 24–48 ساعة في أيام العمل."
      : "Choose the best channel to reach us. We reply within 24–48 business hours."
  );

  return (
    <main dir={dir} data-locale={locale} className="bg-bg text-text">
      <section className="relative overflow-hidden bg-bg">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 end-8 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 start-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-40">
          <Breadcrumbs locale={locale} />
          <div className={locale === "ar" ? "text-right" : "text-left"}>
            <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-6 shadow-card">
                <div
                  className="pointer-events-none absolute inset-0 opacity-70"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(circle at 15% 10%, rgb(var(--color-primary-rgb) / 0.12), transparent 55%), radial-gradient(circle at 85% 20%, rgb(var(--color-secondary-rgb) / 0.12), transparent 60%)",
                  }}
                />
                <div className="relative -mx-6 -mt-6 h-12 bg-gradient-to-l from-secondary to-primary">
                  <div className="absolute inset-0 opacity-60 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0%,transparent_55%)]" />
                  <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35)_0%,transparent_60%)]" />
                </div>
                <div className="flex items-center gap-3 text-primary">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                    <MessageCircle className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-primary/70">
                      {content.eyebrow}
                    </p>
                    <h2 className="text-2xl font-semibold text-text">
                      {content.contactDialog.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {content.contactDialog.description}
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 grid gap-4 sm:grid-cols-2">
                  {content.contactActions.map((action) => {
                    const Icon = contactIcons[action.id] ?? MessageCircle;
                    const actionHref = resolveHref(locale, action.href);
                    const isExternal = actionHref.startsWith("http");
                    const value = action.value?.trim();

                    const card = (
                      <div className="rounded-2xl border border-border/60 bg-surface/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Icon className="h-5 w-5" />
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
                          <p className="mt-3 text-sm font-semibold text-primary">
                            {value}
                          </p>
                        )}
                      </div>
                    );

                    if (actionHref) {
                      return (
                        <a
                          key={action.id}
                          href={actionHref}
                          {...(isExternal
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {card}
                        </a>
                      );
                    }

                    return <div key={action.id}>{card}</div>;
                  })}
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-6 shadow-card">
                <div
                  className="pointer-events-none absolute inset-0 opacity-70"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 10%, rgb(var(--color-primary-rgb) / 0.1), transparent 55%), radial-gradient(circle at 85% 20%, rgb(var(--color-secondary-rgb) / 0.1), transparent 60%)",
                  }}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems[0]?.label ?? (locale === "ar" ? "وقت الاستجابة" : "Response time")}
                      </p>
                      <p className="text-sm text-muted">
                        {content.infoItems[0]?.value}
                      </p>
                      {content.infoItems[0]?.description && (
                        <p className="text-xs text-muted/80">
                          {content.infoItems[0].description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems[1]?.label ?? (locale === "ar" ? "البريد الإلكتروني" : "Email")}
                      </p>
                      <p className="text-sm text-muted">
                        {content.infoItems[1]?.value}
                      </p>
                      {content.infoItems[1]?.description && (
                        <p className="text-xs text-muted/80">
                          {content.infoItems[1].description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <PhoneCall className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems[2]?.label ?? (locale === "ar" ? "الهاتف" : "Phone")}
                      </p>
                      <p className="text-sm text-muted">
                        {content.infoItems[2]?.value}
                      </p>
                      {content.infoItems[2]?.description && (
                        <p className="text-xs text-muted/80">
                          {content.infoItems[2].description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {locale === "ar" ? "العنوان" : "Address"}
                      </p>
                      <p className="text-sm text-muted">
                        {locale === "ar"
                          ? "اليمن - صنعاء - مكتب 5"
                          : "Office 5, Sana'a, Yemen"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-6 shadow-card">
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 20% 10%, rgb(var(--color-primary-rgb) / 0.12), transparent 55%), radial-gradient(circle at 85% 20%, rgb(var(--color-secondary-rgb) / 0.12), transparent 60%)",
                }}
              />
              <div className="relative -mx-6 -mt-6 h-12 bg-gradient-to-l from-secondary to-primary">
                <div className="absolute inset-0 opacity-60 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0%,transparent_55%)]" />
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35)_0%,transparent_60%)]" />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-text">
                  {locale === "ar" ? "راسلنا عبر البريد" : "Email us"}
                </h3>
                <p className="text-sm text-muted">
                  {locale === "ar"
                    ? "أرسل رسالة موجزة وسنعود إليك في أسرع وقت."
                    : "Send a brief message and we will get back to you soon."}
                </p>
                <a
                  href="mailto:info@pcfyemen.org"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-card transition hover:-translate-y-0.5"
                >
                  {locale === "ar" ? "إرسال رسالة" : "Send message"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
