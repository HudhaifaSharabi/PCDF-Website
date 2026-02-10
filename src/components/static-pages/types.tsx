import { BookOpen, Compass, Globe, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "../../../lib/utils";

export type StaticLocale = "ar" | "en";

export type StaticPageProfileFile = {
  href: string;
  language: StaticLocale;
  size?: string;
};

export type StaticPageIdentity = {
  about?: string;
  vision?: string;
  mission?: string;
  values?: string[];
  goals?: string[];
};

export type StaticPageSection =
  | {
      type: "richtext";
      id?: string;
      heading?: string;
      bodyHtml: string;
    }
  | {
      type: "bullets";
      id?: string;
      heading?: string;
      items: string[];
    }
  | {
      type: "highlights";
      id?: string;
      heading?: string;
      items: Array<{ title: string; desc: string; icon?: string }>;
    }
  | {
      type: "gallery";
      id?: string;
      heading?: string;
      images: Array<{ src: string; alt: string }>;
    }
  | {
      type: "cta";
      id?: string;
      heading: string;
      desc?: string;
      button: { label: string; href: string };
    };

export type StaticPageContent = {
  title: string;
  subtitle?: string;
  cover?: { src: string; alt: string };
  profileFiles?: StaticPageProfileFile[];
  identity?: StaticPageIdentity;
  showProfileCard?: boolean;
  sections: StaticPageSection[];
};

export type StaticTemplateProps = {
  content: StaticPageContent;
  dir: "rtl" | "ltr";
  locale: StaticLocale;
};

export function getSectionId(section: StaticPageSection, index: number) {
  if (section.id) {
    return section.id;
  }

  const heading = "heading" in section ? section.heading : undefined;
  const slug =
    heading
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") ?? "";

  if (slug) {
    return `${slug}-${index + 1}`;
  }

  return `section-${index + 1}`;
}

export function RichTextBlock({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-4 text-sm leading-relaxed text-muted [&_p]:leading-relaxed [&_p]:text-sm [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-primary [&_strong]:text-text [&_ul]:list-disc [&_ul]:ps-5 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:ps-5 [&_ol]:space-y-2 [&_li]:text-sm",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

const iconMatchers: Array<{ match: string[]; Icon: typeof Sparkles }> = [
  { match: ["shield", "protect"], Icon: ShieldCheck },
  { match: ["heart", "care", "support"], Icon: HeartHandshake },
  { match: ["compass", "direction", "map"], Icon: Compass },
  { match: ["book", "learn", "guide"], Icon: BookOpen },
  { match: ["globe", "world", "global"], Icon: Globe },
];

export function HighlightIcon({
  name,
  className,
}: {
  name?: string;
  className?: string;
}) {
  const normalized = (name ?? "").toLowerCase();
  const matched =
    iconMatchers.find((entry) =>
      entry.match.some((key) => normalized.includes(key))
    )?.Icon ?? Sparkles;
  const Icon = matched;

  return <Icon className={cn("h-5 w-5", className)} aria-hidden="true" />;
}
