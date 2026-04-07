"use client";

import Link from "next/link";
import { DonationCta } from "./donation-cta";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube, Twitter } from "lucide-react";
import { useLanguage } from "./language-provider";
import type { Locale } from "../data/content";
import { withLocale } from "../lib/locale";

const socials = [
  { icon: Facebook, href: "https://facebook.com/PCF", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/PCF", label: "Instagram" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/PCF",
    label: "LinkedIn",
  },
  { icon: Youtube, href: "https://youtube.com/@PCF", label: "YouTube" },
  { icon: Twitter, href: "https://twitter.com/PCF", label: "Twitter" },
] as const;

export function SiteFooter({ locale }: { locale: Locale }) {
  const { t, direction } = useLanguage();

  return (
    <footer className="relative mt-40 border-t border-transparent bg-[#585858]" dir={direction}>
      {/* Decorative Brain Background */}
      {/* Decorative Brain Background */}
      <div className="absolute top-0 bottom-0 rtl:-right-5 ltr:-left-5 w-[120px] sm:w-[160px] lg:w-[220px]  pointer-events-none overflow-hidden">
        <Image
          src="/Group 14.svg"
          alt=""
          fill
          // تم تغيير cover إلى contain وإضافة محاذاة الصورة للحواف
          className="object-contain object-left rtl:object-right scale-x-100 rtl:-scale-x-100"
        />
      </div>    
      <div className="relative z-10 w-full text-white ">
        {/* CTA */}
        <DonationCta />

        {/* Main grid */}
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
            {/* Brand */}
            <div className="space-y-6 lg:pr-10">
              <div className="flex items-center gap-4">
               
                <Image
                  src="/logo-dark.png"
                  alt="PCF Logo"
                  width={110}
                  height={110}
                  className="block"
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-white/80">
                    PCF
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {locale === "ar" ? "بوابتك للتأثير" : "Your gateway to impact"}
                  </p>
                </div>
              </div>
              <h2 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                {t.footer.tagline}
              </h2>
              <p className="max-w-xl text-xs text-white/70 leading-relaxed">
                {locale === "ar"
                  ? "نشارك تقارير أثر موثقة ونبني شراكات مستدامة مع المانحين."
                  : "We share verified impact reports and build sustainable partnerships."}
              </p>
            </div>

            {/* Links Columns */}
            {t.footer.links.map((group) => (
              <div key={group.title} className="space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  {group.title}
                </h3>
                <ul className="space-y-4 text-sm font-medium text-white/80">
                  {group.links.map((link) => {
                    const isExternal = link.href.startsWith("http") || link.href.startsWith("mailto");
                    return (
                      <li key={link.label}>
                        <Link
                          href={isExternal ? link.href : withLocale(locale, link.href)}
                          className="hover:text-white hover:underline underline-offset-4 transition-all duration-200"
                          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* Contact Info & Newsletter */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {locale === "ar" ? "تواصل معنا" : "Contact Us"}
              </h3>
              <ul className="space-y-4 text-sm font-medium text-white/80">
                <li>
                  <a href="#" className="flex items-start gap-3 hover:text-white transition-colors group">
                    <MapPin className="h-5 w-5 shrink-0 text-white/60 group-hover:text-primary transition-colors" />
                    <span>{t.footer.contact.address}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${t.footer.contact.phone}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                    <Phone className="h-5 w-5 shrink-0 text-white/60 group-hover:text-primary transition-colors" />
                    <span dir="ltr">{t.footer.contact.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${t.footer.contact.email}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                    <Mail className="h-5 w-5 shrink-0 text-white/60 group-hover:text-primary transition-colors" />
                    <span>{t.footer.contact.email}</span>
                  </a>
                </li>
              </ul>

              <div className="pt-4 border-t border-white/10">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                  {locale === "ar" ? "القائمة البريدية" : "Newsletter"}
                </h3>
                <form className="flex" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    placeholder={locale === "ar" ? "البريد الإلكتروني" : "Email Address"} 
                    className="w-full bg-white/5 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 rounded-l-md rounded-r-none rtl:rounded-l-none rtl:rounded-r-md" 
                    required
                  />
                  <button type="submit" className="bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition rounded-r-md rounded-l-none rtl:rounded-l-md rtl:rounded-r-none">
                    {locale === "ar" ? "اشتراك" : "Subscribe"}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 text-sm text-white/75">
              {/* <MapPin className="h-4 w-4" />
              <span>{t.footer.contact.address}</span> */}
            </div>
            <div className="flex gap-3">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-[#3a656e] transition transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-4 text-center text-xs text-white/50 bg-black/10 backdrop-blur-sm">
        {t.footer.rights}
      </div>
    </footer>
  );
}
