"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";

export function PartnersSection() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="partners"
      className="bg-white py-24 dark:bg-[#070d1c] overflow-hidden"
      dir={direction}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading">{t.partners.heading}</h2>
          <p className="section-subheading">{t.partners.description}</p>
        </div>

        {/* شريط متحرك */}
        <div className="relative mt-12 flex overflow-hidden">
          <div className="animate-marquee flex min-w-full gap-12">
            {t.partners.partners.map((partner) => (
              <div
                key={partner.name}
                className="flex h-24 min-w-[160px] items-center justify-center rounded-2xl border border-darkBlue/5 bg-lightGray/40 px-6 dark:border-white/10 dark:bg-white/5"
              >
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={120}
                  height={60}
                  className="h-12 w-auto grayscale transition duration-300 hover:grayscale-0"
                />
              </div>
            ))}
            {/* تكرار الشركاء عشان يصير loop */}
            {t.partners.partners.map((partner) => (
              <div
                key={partner.name + "-duplicate"}
                className="flex h-24 min-w-[160px] items-center justify-center rounded-2xl border border-darkBlue/5 bg-lightGray/40 px-6 dark:border-white/10 dark:bg-white/5"
              >
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={120}
                  height={60}
                  className="h-12 w-auto grayscale transition duration-300 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
