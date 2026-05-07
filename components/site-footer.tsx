"use client";

import Link from "next/link";
import { useState } from "react";
import { subscribeToNewsletter } from "../app/actions";
import { DonationCta } from "./donation-cta";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube, Twitter } from "lucide-react";
import { useLanguage } from "./language-provider";
import type { Locale } from "../data/content";
import { withLocale } from "../lib/locale";

const socials = [
  { icon: Facebook, href: "https://www.facebook.com/PCDFYE?mibextid=LQQJ4d", label: "Facebook" },
  {
    icon: Linkedin,
    href: "https://ye.linkedin.com/company/psychiatric-care-foundation",
    label: "LinkedIn",
  },
  { icon: Youtube, href: "https://www.youtube.com/@psychiatriccarefoundation7992", label: "YouTube" },
  { icon: Twitter, href: "https://x.com/pychiatric", label: "Twitter" },
] as const;

export function SiteFooter({ locale }: { locale: Locale }) {
  const { t, direction } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setServerMessage("");
    try {
      const response = await subscribeToNewsletter(email);
      const message = response.message || (locale === "ar" ? (response.success ? "تم الاشتراك بنجاح!" : "حدث خطأ. يرجى المحاولة لاحقاً.") : (response.success ? "Subscribed successfully!" : "An error occurred. Please try again."));

      if (response.success) {
        setStatus("success");
        setServerMessage(message);
        setEmail("");
        // Reset success message after 5 seconds
        setTimeout(() => {
          setStatus("idle");
          setServerMessage("");
        }, 5000);
      } else {
        setStatus("error");
        setServerMessage(message);
      }
    } catch (err) {
      setStatus("error");
      setServerMessage(locale === "ar" ? "تعذر الاتصال بالخادم" : "Could not connect to server");
    }
  };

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
                  width={180}
                  height={180}
                  className="block"
                />
                <div>
                 
                 
                </div>
              </div>
              <h2 className="text-l  sm:text-xl">
                {t.footer.tagline}
              </h2>
             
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
                <form className="flex flex-col gap-2" onSubmit={handleSubscribe}>
                  <div className="flex">
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === "loading" || status === "success"}
                      placeholder={locale === "ar" ? "البريد الإلكتروني" : "Email Address"} 
                      className="w-full bg-white/5 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 rounded-l-md rounded-r-none rtl:rounded-l-none rtl:rounded-r-md disabled:opacity-50" 
                      required
                    />
                    <button 
                      type="submit" 
                      disabled={status === "loading" || status === "success"}
                      className="bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition rounded-r-md rounded-l-none rtl:rounded-l-md rtl:rounded-r-none disabled:opacity-50 min-w-[80px] flex justify-center items-center"
                    >
                      {status === "loading" ? (
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      ) : (locale === "ar" ? "اشتراك" : "Subscribe")}
                    </button>
                  </div>
                  {status === "success" && serverMessage && (
                    <p className="text-xs text-green-400">
                      {serverMessage}
                    </p>
                  )}
                  {status === "error" && serverMessage && (
                    <p className="text-xs text-red-400">
                      {serverMessage}
                    </p>
                  )}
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

      <div className="relative border-t border-white/10 py-5 bg-black/20 backdrop-blur-md z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs md:text-sm text-white/50 font-medium">
            {t.footer.rights}
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm font-medium">
            <span className="text-white/50">{locale === "ar" ? "تطوير وإبداع:" : "Developed & Crafted by:"}</span>
            <Link 
              href="https://simsaarsoft.com/ar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative group flex items-center gap-2 overflow-hidden rounded-full px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-20 h-6 z-10 transition-transform duration-300 group-hover:scale-105">
                <Image 
                  src="/images/simsaar_logo/logo.webp"
                  alt="Simsaar Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <svg 
                className="w-4 h-4 text-white opacity-0 ltr:-translate-x-2 ltr:group-hover:translate-x-0 rtl:translate-x-2 rtl:group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 z-10 relative rtl:rotate-180" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
