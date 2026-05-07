"use client";

import { MessageCircle, Clock, Mail, PhoneCall, MapPin } from "lucide-react";
import { PageHero } from "../../../components/page-hero";
import { motion } from "framer-motion";
import { isExternalHref, withLocale } from "../../../lib/locale";
import type { Locale } from "../../../data/content";
import { WhatsappIcon } from "../../../components/floating-contact-button";

const contactIcons: Record<string, React.ElementType> = {
  whatsapp: WhatsappIcon,
  hotline: PhoneCall,
  email: Mail,
};

function resolveHref(locale: Locale, href?: string) {
  if (!href) return "";
  if (isExternalHref(href)) return href;
  return withLocale(locale, href);
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

interface ContactClientProps {
  locale: "ar" | "en";
  dir: "rtl" | "ltr";
  title: string;
  description: string;
  content: any; // Type accurately if extracted from getFaqContent
  imageSrc?: string;
}

export default function ContactClient({
  locale,
  dir,
  title,
  description,
  content,
  imageSrc,
}: ContactClientProps) {
  return (
    <main dir={dir} data-locale={locale} className="bg-bg text-text">
      <PageHero
        title={title}
        breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
        locale={locale}
        imageSrc={imageSrc || "/A7M00471.jpg"}
        breadcrumbs={[{ label: title }]}
      />
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-6xl px-6 pt-12 pb-8"
      >
        <div className={locale === "ar" ? "text-right" : "text-left"}>
          <p className="max-w-3xl text-base leading-7 text-muted sm:text-lg">
            {description}
          </p>
        </div>
      </motion.div>

      <section className="pb-20 overflow-hidden">
        <motion.div 
          className="mx-auto w-full max-w-6xl px-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <motion.div variants={itemVariants} className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-6 shadow-card hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-3 text-primary">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                    <MessageCircle className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-primary/70">
                      {content.eyebrow || (locale === "ar" ? "تواصل الآن" : "GET IN TOUCH")}
                    </p>
                    <h2 className="text-2xl font-semibold text-text">
                      {content.contactDialog?.title || (locale === "ar" ? "كيف يمكننا مساعدتك؟" : "How can we help you?")}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {content.contactDialog?.description || (locale === "ar" ? "اختر الطريقة الأنسب لك للتواصل معنا" : "Choose the most convenient way to reach us.")}
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 grid gap-4 sm:grid-cols-2">
                  {(content.contactActions || []).map((action: any, index: number) => {
                    const Icon = contactIcons[action.id] ?? MessageCircle;
                    const actionHref = resolveHref(locale, action.href);
                    const isExternal = actionHref.startsWith("http");
                    const value = action.value?.trim();

                    const card = (
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="rounded-2xl border border-border/60 bg-surface/80 p-4 shadow-sm transition-colors hover:border-primary/40 h-full"
                      >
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
                      </motion.div>
                    );

                    if (actionHref) {
                      return (
                        <a
                          key={action.id}
                          href={actionHref}
                          {...(isExternal
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="h-full block"
                        >
                          {card}
                        </a>
                      );
                    }

                    return <div key={action.id} className="h-full">{card}</div>;
                  })}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-6 shadow-card hover:shadow-xl transition-all duration-300">
                <div className="grid gap-4 sm:grid-cols-2">
                  <motion.div whileHover={{ x: locale === "ar" ? -5 : 5 }} className="flex items-start gap-3 transition-transform">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems?.[0]?.label ?? (locale === "ar" ? "وقت الاستجابة" : "Response time")}
                      </p>
                      <p className="text-sm text-muted">
                        {content.infoItems?.[0]?.value}
                      </p>
                      {content.infoItems?.[0]?.description && (
                        <p className="text-xs text-muted/80 mt-1">
                          {content.infoItems[0].description}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ x: locale === "ar" ? -5 : 5 }} className="flex items-start gap-3 transition-transform">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems?.[1]?.label ?? (locale === "ar" ? "البريد الإلكتروني" : "Email")}
                      </p>
                      <p className="text-sm text-muted break-all">
                        {content.infoItems?.[1]?.value}
                      </p>
                      {content.infoItems?.[1]?.description && (
                        <p className="text-xs text-muted/80 mt-1">
                          {content.infoItems[1].description}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ x: locale === "ar" ? -5 : 5 }} className="flex items-start gap-3 transition-transform">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <PhoneCall className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems?.[2]?.label ?? (locale === "ar" ? "الهاتف" : "Phone")}
                      </p>
                      <p className="text-sm text-muted">
                        {content.infoItems?.[2]?.value}
                      </p>
                      {content.infoItems?.[2]?.description && (
                        <p className="text-xs text-muted/80 mt-1">
                          {content.infoItems[2].description}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ x: locale === "ar" ? -5 : 5 }} className="flex items-start gap-3 transition-transform">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        {content.infoItems?.[3]?.label ?? (locale === "ar" ? "العنوان" : "Address")}
                      </p>
                      <p className="text-sm text-muted">
                        {content.infoItems?.[3]?.value ?? (locale === "ar"
                          ? "اليمن - صنعاء - مكتب 5"
                          : "Office 5, Sana'a, Yemen")}
                      </p>
                      {content.infoItems?.[3]?.description && (
                        <p className="text-xs text-muted/80 mt-1">
                          {content.infoItems[3].description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface/90 p-8 shadow-card flex flex-col justify-center hover:shadow-xl transition-all duration-300">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-text">
                  {content.emailCard?.title || (locale === "ar" ? "راسلنا عبر البريد" : "Email us")}
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {content.emailCard?.description || (locale === "ar"
                    ? "أرسل رسالة موجزة وسنعود إليك في أسرع وقت."
                    : "Send a brief message and we will get back to you soon.")}
                </p>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`mailto:${content.emailCard?.email || "info@pcfyemen.org"}`}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white shadow-card transition-colors hover:bg-primary/90"
                >
                  {content.emailCard?.buttonText || (locale === "ar" ? "إرسال رسالة" : "Send message")}
                </motion.a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
