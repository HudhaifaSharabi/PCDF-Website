"use client";

import Link from "next/link";
import { DonationCta } from "./donation-cta";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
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
                  width={72}
                  height={72}
                  className="block"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/80">
                    PCF
                  </p>
                  <p className="text-lg font-semibold text-white">
                    {locale === "ar" ? "بوابتك للتأثير" : "Your gateway to impact"}
                  </p>
                </div>
              </div>
              <h2 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
                {t.footer.tagline}
              </h2>
              <p className="max-w-xl text-sm text-white/70">
                {locale === "ar"
                  ? "نشارك تقارير أثر موثقة ونبني شراكات مستدامة مع المانحين."
                  : "We share verified impact reports and build sustainable partnerships."}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${t.footer.contact.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  {t.footer.contact.phone}
                </a>
                <a
                  href={`mailto:${t.footer.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  {t.footer.contact.email}
                </a>
              </div>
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
