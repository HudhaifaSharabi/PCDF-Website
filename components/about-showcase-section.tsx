"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { AboutSection } from "../src/lib/server/get-homepage";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";
import { withLocale } from "../lib/locale";
import { BrainSvg } from "./ui/brain-svg";

function RichText({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn(
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default function AboutShowcaseSection({
  content,
  locale,
  hideButton,
}: {
  content?: AboutSection;
  locale: "ar" | "en";
  hideButton?: boolean;
}) {
  const direction: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const isRtl = direction === "rtl";

  const storyHtml = content?.description || "";
  const storyHeading = content?.title || (locale === "ar" ? "عن المؤسسة" : "About Us");

  const imageUrl = content?.image_url?.startsWith("/") 
    ? `https://admin.pcfyemen.org${content.image_url}` 
    : content?.image_url || "/7-2.JPG";

  const reduce = useReducedMotion();

  return (
    <section
      id="about-showcase"
      className="relative overflow-hidden bg-brand-primary py-12 sm:py-20"
      dir={direction}
    >
      <BrainSvg 
        className={cn(
          "pointer-events-none absolute top-1/2 w-[220px] -translate-y-1/2 opacity-30 lg:w-[380px]",
          locale === "en" ? "-right-16 lg:-right-20" : "-end-16 lg:-end-20"
        )}
        flipHorizontal={locale === "en"}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 flex flex-col items-start text-white lg:order-1"
          >
            <h2 className="mb-6 font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl drop-shadow-sm">
              {storyHeading}
            </h2>

            <div className="mb-10 w-full text-base leading-relaxed text-white/95 sm:text-lg sm:leading-loose">
              {storyHtml && <RichText html={storyHtml} />}
            </div>

            {!hideButton && content?.button_text && content?.button_link && (
              <Button
                href={content.button_link}
                className="!bg-brand-secondary !text-white hover:!bg-brand-secondary/90 border-transparent px-10 py-3.5 text-base font-bold tracking-wide shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
              >
                {content.button_text}
              </Button>
            )}
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative order-1 lg:order-2"
          >
            {/* White frame wrapper matching the design, but with the sliding stack */}
            <div className="relative overflow-hidden rotation-10 rounded-[3rem] border-2 border-white/90 p-4 sm:p-5 backdrop-blur-sm shadow-2xl bg-white/5">
              <div className="relative aspect-[4/3] w-full rounded-[2.5rem]">
                <motion.div
                  className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-border/20 bg-transparent shadow-none"
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -5, scale: 1.02 }
                  }
                >
                  <Image
                    src={imageUrl}
                    alt={storyHeading}
                    fill
                    sizes="(min-width: 1024px) 50vw, 92vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              </div>
              
              {/* Badge Overlay */}
             
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
