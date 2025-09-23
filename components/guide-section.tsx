"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  Compass,
  ArrowRight,
  Shield,
  HeartHandshake,
  BookOpen,
} from "lucide-react";
import { useLanguage } from "./language-provider";
import { cn } from "../lib/utils";

/**
 * GuideSectionV2
 * Ultra‑modern, non‑traditional StoryBrand "Guide" section for a software company.
 * Focus: Empathy → Authority → Simple Plan → Proof → CTA
 * Design: glass / neon accents, sticky narrative rail, interactive step cards.
 * RTL-aware. Drop-in Tailwind + Framer Motion only.
 */
export default function GuideSectionV2() {
  const { t, direction, language } = useLanguage();
  const isRTL = direction === "rtl";

  // Fallbacks so it renders even if some keys are missing
  const guide = t?.guide ?? {
    heading:
      language === "ar"
        ? "نقودك بخطة واضحة نحو النتيجة"
        : "We guide you with a clear path to outcomes",
    empathy:
      language === "ar"
        ? "نفهم الفوضى: منتجات غير متمايزة، رسائل مبهمة، وتجارب لا تُقنع."
        : "We get the chaos: undifferentiated products, fuzzy messaging, and UX that doesn’t convert.",
    authority:
      language === "ar"
        ? "بخبرة عملية عبر مشاريع متعددة القطاعات، نبني نسخًا تعمل، وتصاميم تعيش، وتجارب تدفع المستخدم للفعل."
        : "With cross‑sector builds, we ship copy that sells, design that lives, and UX that drives action.",
    stats: [
      language === "ar" ? "+50 إطلاق ناجح" : "+50 successful launches",
      language === "ar"
        ? "+120 صفحة هبوط مُحسَّنة"
        : "+120 optimized landing pages",
      language === "ar"
        ? "<2 أسابيع للوصول لأول قيمة"
        : "<2 weeks to first value",
    ],
    values: [
      language === "ar" ? "الوضوح" : "Clarity",
      language === "ar" ? "السرعة" : "Speed",
      language === "ar" ? "الشفافية" : "Transparency",
      language === "ar" ? "الجودة" : "Quality",
    ],
    quote: {
      text:
        language === "ar"
          ? "عندما أصبحت الضوضاء أعلى من رسالتنا، منحونا خارطة طريق واضحة ونتائج ملموسة."
          : "When the noise drowned our message, they gave us a clear roadmap and tangible results.",
      attribution:
        language === "ar"
          ? "مدير نمو – عميل SaaS"
          : "Growth Lead – SaaS client",
    },
  };

  // StoryBrand plan (3 steps)
  const plan = useMemo(
    () => [
      {
        icon: Compass,
        title: language === "ar" ? "نستمع ونفهم" : "We listen and understand",
        desc:
          language === "ar"
            ? "نقترب من المجتمعات لنحدد احتياجاتهم الحقيقية."
            : "We engage with communities to identify their real needs.",
      },
      {
        icon: BookOpen,
        title: language === "ar" ? "نصمم التدخل" : "We design the response",
        desc:
          language === "ar"
            ? "نضع برامج للصحة، الحماية، والتعليم تناسب كل حالة."
            : "We design programs for health, protection, and education tailored to each case.",
      },
      {
        icon: Shield,
        title: language === "ar" ? "نحمي ونمكّن" : "We protect and empower",
        desc:
          language === "ar"
            ? "نعمل مع الشركاء لبناء بيئة آمنة تعيد الكرامة."
            : "We partner to build safe environments that restore dignity.",
      },
    ],
    [language]
  );

  const rails = {
    rail: "from-slate-900/5 via-white/40 to-slate-900/5 dark:from-slate-900 dark:via-slate-900/50 dark:to-slate-900",
    chip: "bg-white/80 dark:bg-white/10 border-white/40 dark:border-white/10 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.3)]",
    glow: "before:absolute before:-inset-1 before:rounded-[2rem] before:bg-gradient-to-r before:from-primary/20 before:to-cyan-400/20 before:blur-xl before:content-['']",
  } as const;

  return (
    <section
      id="guide"
      dir={direction}
      className="relative min-h-screen flex items-center overflow-hidden py-28"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -end-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -start-24 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Narrative Rail */}
        <aside className={cn("sticky top-24 self-start", rails.glow)}>
          <div
            className={cn(
              "rounded-[2rem] border p-8 backdrop-blur-xl",
              rails.chip
            )}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-primary/80 mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />{" "}
              {language === "ar" ? "المرشد" : "The Guide"}
            </p>
            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-4xl">
              {guide.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {guide.empathy}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {guide.authority}
            </p>

            {/* Proof chips */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {guide.stats?.slice(0, 4).map((s: string) => (
                <div
                  key={s}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-sm font-semibold",
                    rails.chip
                  )}
                >
                  {s}
                </div>
              ))}
            </div>

            {/* Values */}
            {guide.values && (
              <div className="mt-6 flex flex-wrap gap-2">
                {guide.values.map((v: string) => (
                  <span
                    key={v}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary backdrop-blur hover:bg-primary/20 transition"
                  >
                    {v}
                  </span>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Action Canvas */}
        <div className="space-y-10">
          {/* Step Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {plan.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border p-6 backdrop-blur-xl",
                  rails.chip
                )}
              >
                {/* Accent line */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-cyan-400" />
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-primary/15 p-3 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {desc}
                    </p>
                  </div>
                </div>
                {/* <ArrowRight
                  className={cn(
                    "absolute -bottom-2 -end-2 h-12 w-12 opacity-20 transition group-hover:translate-x-1 group-hover:-translate-y-1",
                    isRTL ? "rotate-180" : ""
                  )}
                /> */}
              </motion.div>
            ))}
          </div>

          {/* Outcomes / Success Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className={cn(
              "rounded-[2rem] border p-8 backdrop-blur-xl",
              rails.chip
            )}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-primary/80 mb-3 flex items-center gap-2">
              <HeartHandshake className="h-4 w-4" />{" "}
              {language === "ar" ? "خطواتنا القادمة" : "Our Next Steps"}
            </p>
            <ul
              className={cn(
                "grid gap-3 text-sm text-slate-700 dark:text-slate-200",
                isRTL ? "pr-5" : "pl-5"
              )}
            >
              {[
                language === "ar"
                  ? "توفير جلسات دعم نفسي آمنة للأسر المتضررة"
                  : "Deliver safe psychosocial support sessions for affected families",
                language === "ar"
                  ? "فتح مساحات تعليمية للأطفال المنقطعين عن الدراسة"
                  : "Open learning spaces for out-of-school children",
                language === "ar"
                  ? "تمكين النساء والشباب بفرص حماية وسبل عيش"
                  : "Empower women and youth with protection and livelihood opportunities",
                language === "ar"
                  ? "تعزيز الشراكات لتوسيع نطاق الاستجابة الإنسانية"
                  : "Strengthen partnerships to expand humanitarian response",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Proof / Quote */}
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className={cn(
              "relative overflow-hidden rounded-[2rem] border p-8 backdrop-blur-xl",
              rails.chip
            )}
          >
            <div className="absolute -inset-1 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.12),transparent_60%)]" />
            <div className="relative">
              <p className="text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
                {guide.quote?.text}
              </p>
              <span className="mt-2 block text-xs uppercase tracking-[0.3em] text-primary/80">
                {guide.quote?.attribution}
              </span>
            </div>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
