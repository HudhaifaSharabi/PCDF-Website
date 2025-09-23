"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./language-provider";

const socials = [
  { icon: Facebook, href: "https://facebook.com/PCDF", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/PCDF", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/PCDF", label: "LinkedIn" },
] as const;

export function SiteFooter() {
  const { t, direction } = useLanguage();

  return (
    <footer
      className="relative min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#0d1b2a] via-[#0a1325] to-[#050910] text-white overflow-hidden"
      dir={direction}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('/grid.svg')] bg-cover" />

      {/* Content */}
      <div className="relative container mx-auto flex flex-col flex-1 justify-center px-6 py-20 gap-20">
        {/* Top: Logo + tagline */}
        <div className="flex flex-col items-center text-center gap-6">
          <Image
            src="/logo-light.png"
            alt="PCDF Logo"
            width={160}
            height={160}
            className="block dark:hidden"
            priority
          />
          <Image
            src="/logo-dark.png"
            alt="PCDF Logo"
            width={160}
            height={160}
            className="hidden dark:block"
            priority
          />
          <p className="max-w-2xl text-lg text-white/70 leading-relaxed">
            {t.footer.tagline}
          </p>
        </div>

        {/* Middle: Links + Contact + Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Links */}
          <div className="space-y-6">
            {t.footer.links.map((group) => (
              <div key={group.title} className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/70 hover:text-white transition"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Stay Updated
            </h3>
            <p className="text-sm text-white/70">
              Subscribe to get the latest updates and impact stories.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-darkBlue hover:bg-primary/90"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t.footer.contact.title}
            </h3>
            <p className="flex items-center justify-center md:justify-start gap-2 text-sm text-white/80">
              <Phone className="h-4 w-4" />
              <a href={`tel:${t.footer.contact.phone}`} className="hover:underline">
                {t.footer.contact.phone}
              </a>
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2 text-sm text-white/80">
              <Mail className="h-4 w-4" />
              <a href={`mailto:${t.footer.contact.email}`} className="hover:underline">
                {t.footer.contact.email}
              </a>
            </p>
            <p className="flex items-start justify-center md:justify-start gap-2 text-sm text-white/80">
              <MapPin className="h-4 w-4 mt-0.5" />
              <span>{t.footer.contact.address}</span>
            </p>
          </div>
        </div>

        {/* Partners marquee */}
        <div className="overflow-hidden">
          <div className="animate-marquee flex gap-12">
            {t.partners?.partners?.map((partner) => (
              <Image
                key={partner.name}
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={120}
                height={60}
                className="h-12 w-auto grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition"
              />
            ))}
            {/* Duplicate for infinite loop */}
            {t.partners?.partners?.map((partner) => (
              <Image
                key={partner.name + "-dup"}
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={120}
                height={60}
                className="h-12 w-auto grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition"
              />
            ))}
          </div>
        </div>

        {/* Socials */}
        <div className="flex justify-center gap-4">
          {socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-primary hover:border-primary hover:text-darkBlue transition transform hover:scale-110"
              aria-label={social.label}
            >
              <social.icon className="h-5 w-5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 py-4 text-center text-xs text-white/50 bg-[#050910]/60 backdrop-blur-sm">
        {t.footer.rights}
      </div>
    </footer>
  );
}
