import { StaticTemplateA } from "./StaticTemplateA";
import { StaticTemplateB } from "./StaticTemplateB";
import { StaticTemplateC } from "./StaticTemplateC";
import type { StaticPageContent, StaticLocale } from "./types";

export type StaticPageRendererProps = {
  template: "A" | "B" | "C";
  content: StaticPageContent;
  dir: "rtl" | "ltr";
  locale: StaticLocale;
};

export function StaticPageRenderer({
  template,
  content,
  dir,
  locale,
}: StaticPageRendererProps) {
  if (template === "B") {
    return <StaticTemplateB content={content} dir={dir} locale={locale} />;
  }

  if (template === "C") {
    return <StaticTemplateC content={content} dir={dir} locale={locale} />;
  }

  return <StaticTemplateA content={content} dir={dir} locale={locale} />;
}

export type { StaticPageContent, StaticLocale } from "./types";
