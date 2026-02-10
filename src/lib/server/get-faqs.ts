import "server-only";
import { Locale } from "../../../data/content";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqSection = {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "heart" | "globe" | "shield";
  items: FaqItem[];
};

export type FaqInfoItem = {
  label: string;
  value: string;
  description?: string;
};

export type FaqCta = {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export type FaqContactAction = {
  id: "whatsapp" | "hotline" | "email";
  label: string;
  description: string;
  href?: string;
  value?: string;
};

export type FaqContactDialog = {
  title: string;
  description: string;
  closeLabel: string;
};

export type FaqPageContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  infoTitle: string;
  infoDescription: string;
  infoItems: FaqInfoItem[];
  topicsTitle: string;
  topicsDescription: string;
  questionsTitle: string;
  questionsDescription: string;
  questionCountLabel: string;
  contactButtonLabel: string;
  contactDialog: FaqContactDialog;
  contactActions: FaqContactAction[];
  sections: FaqSection[];
  cta: FaqCta;
};

export async function getFaqContent(locale: Locale): Promise<FaqPageContent> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  // Default empty/loading structure to avoid null checks blowing up, 
  // but heavily simplified to show "No Data" if API fails.
  const emptyContent: FaqPageContent = {
    eyebrow: "",
    title: "",
    subtitle: "",
    description: "",
    infoTitle: "",
    infoDescription: "",
    infoItems: [],
    topicsTitle: "",
    topicsDescription: "",
    questionsTitle: "",
    questionsDescription: "",
    questionCountLabel: "",
    contactButtonLabel: "",
    contactDialog: { title: "", description: "", closeLabel: "" },
    contactActions: [],
    sections: [],
    cta: { title: "", description: "", primary: { label: "", href: "" } },
  };

  if (!baseUrl || !authToken) return emptyContent;

  try {
    const res = await fetch(
      `${baseUrl}/api/method/simsaar_site.api.get_faqs?locale=${locale}`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      console.error(`[getFaqContent] FRAPPE ${res.status}`);
      return emptyContent;
    }

    const json = await res.json();
    const data = json?.message || json?.data;
    
    if (!data) return emptyContent;

    return data as FaqPageContent;
  } catch (error) {
    console.error("[getFaqContent] fetch failed", error);
    return emptyContent;
  }
}
