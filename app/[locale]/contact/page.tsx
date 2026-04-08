import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import { getFaqContent } from "../../../src/lib/server/get-faqs";
import { defaultLocale, isLocale } from "../../../lib/locale";
import ContactClient from "./ContactClient";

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
    <ContactClient
      locale={locale}
      dir={dir}
      title={title}
      description={description}
      content={content}
    />
  );
}
