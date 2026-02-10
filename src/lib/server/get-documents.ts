import "server-only";

import type { Locale } from "../../../data/content";
import type { DocumentItem } from "../../../data/documents";
// import { getAllDocuments } from "../../../data/documents";

export type DocumentFilter = {
  key: string;
  label: string;
  sortOrder: number;
};

export type DocumentsPageContent = {
  title: string;
  description: string;
  filters: DocumentFilter[];
  items: DocumentItem[];
};

type ApiFilter = {
  id?: string | null;
  label?: string | null;
  sort_order?: number | string | null;
};

type ApiItem = {
  id?: string | null;
  title?: string | null;
  description?: string | null;
  filterId?: string | null;
  date?: string | null;
  fileUrl?: string | null;
  thumbnail?: string | null;
  sort_order?: number | string | null;
};

type ApiDocumentsContent = {
  title?: string | null;
  description?: string | null;
  filters?: ApiFilter[] | null;
  items?: ApiItem[] | null;
};

function toText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function abs(baseUrl: string, p?: string | null) {
  if (!p) return "";
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}${p.startsWith("/") ? "" : "/"}${p}`;
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeFilters(filters: ApiFilter[] | null | undefined): DocumentFilter[] {
  const list = Array.isArray(filters) ? filters : [];
  const mapped = list.map((filter, idx) => {
    const label = toText(filter.label) || `Filter ${idx + 1}`;
    const key = toText(filter.id) || slugify(label) || `filter-${idx + 1}`;
    const sortOrder = toNumber(filter.sort_order) ?? idx;
    return { key, label, sortOrder };
  });
  return mapped.sort((a, b) => a.sortOrder - b.sortOrder);
}

function normalizeItems(
  items: ApiItem[] | null | undefined,
  locale: Locale,
  baseUrl: string,
  filterKeys: Set<string>,
  filterKeyByLabel: Map<string, string>,
  filterLabelByKey: Map<string, string>,
  filters: DocumentFilter[]
): DocumentItem[] {
  const list = Array.isArray(items) ? items : [];
  const mapped = list
    .map((item, idx) => {
      const title = toText(item.title) || `Document ${idx + 1}`;
      const keyFromFilterId = toText(item.filterId);
      const keyFromLabel = filterKeyByLabel.get(title);
      const fallbackKey = filters[0]?.key;
      const categoryKey =
        (keyFromFilterId && filterKeys.has(keyFromFilterId)
          ? keyFromFilterId
          : keyFromLabel && filterKeys.has(keyFromLabel)
            ? keyFromLabel
            : fallbackKey || "other") || "other";
      const labelFromKey = filterLabelByKey.get(categoryKey);
      return {
        id: toText(item.id) || `doc-${idx + 1}`,
        title: { ar: title, en: title },
        description: item.description
          ? { ar: toText(item.description), en: toText(item.description) }
          : undefined,
        category: {
          key: categoryKey as DocumentItem["category"]["key"],
          ar: labelFromKey || categoryKey,
          en: labelFromKey || categoryKey,
        },
        fileUrl: abs(baseUrl, item.fileUrl) || "#",
        date: toText(item.date) || undefined,
        thumbnail: abs(baseUrl, item.thumbnail) || undefined,
      } as DocumentItem;
    })
    .filter((item) => item.fileUrl && item.fileUrl !== "#");

  return mapped;
}

export async function getDocumentsContent(locale: Locale): Promise<DocumentsPageContent> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) {
    return {
      title: locale === "ar" ? "الوثائق" : "Documents",
      description:
        locale === "ar"
          ? "تصفح التقارير والملفات والمطويات التوعوية حسب التصنيف."
          : "Browse reports, files, and awareness brochures by category.",
      filters: [],
      items: [],
    };
  }

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_documents_page`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getDocumentsContent] fetch failed", error);
    return {
      title: locale === "ar" ? "الوثائق" : "Documents",
      description:
        locale === "ar"
          ? "تصفح التقارير والملفات والمطويات التوعوية حسب التصنيف."
          : "Browse reports, files, and awareness brochures by category.",
      filters: [],
      items: [],
    };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getDocumentsContent] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return {
      title: locale === "ar" ? "الوثائق" : "Documents",
      description:
        locale === "ar"
          ? "تصفح التقارير والملفات والمطويات التوعوية حسب التصنيف."
          : "Browse reports, files, and awareness brochures by category.",
      filters: [],
      items: [],
    };
  }

  const json = await res.json().catch(() => null);
  const raw: ApiDocumentsContent | null =
    json?.message?.documents?.[locale] ??
    json?.documents?.[locale] ??
    null;

  if (!raw) {
    return {
      title: locale === "ar" ? "الوثائق" : "Documents",
      description:
        locale === "ar"
          ? "تصفح التقارير والملفات والمطويات التوعوية حسب التصنيف."
          : "Browse reports, files, and awareness brochures by category.",
      filters: [],
      items: [],
    };
  }

  const filters = normalizeFilters(raw.filters);
  const filterKeys = new Set(filters.map((filter) => filter.key));
  const filterKeyByLabel = new Map(filters.map((filter) => [filter.label, filter.key]));
  const filterLabelByKey = new Map(filters.map((filter) => [filter.key, filter.label]));
  const items = normalizeItems(
    raw.items,
    locale,
    baseUrl,
    filterKeys,
    filterKeyByLabel,
    filterLabelByKey,
    filters
  );

  return {
    title: toText(raw.title) || (locale === "ar" ? "الوثائق" : "Documents"),
    description: toText(raw.description),
    filters,
    items,
  };
}

export async function getDocumentsContentOrNull(
  locale: Locale
): Promise<DocumentsPageContent | null> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return null;

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_documents_page`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getDocumentsContentOrNull] fetch failed", error);
    return null;
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getDocumentsContentOrNull] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return null;
  }

  const json = await res.json().catch(() => null);
  const raw: ApiDocumentsContent | null =
    json?.message?.documents?.[locale] ??
    json?.documents?.[locale] ??
    null;

  if (!raw) return null;

  const filters = normalizeFilters(raw.filters);
  const filterKeys = new Set(filters.map((filter) => filter.key));
  const filterKeyByLabel = new Map(filters.map((filter) => [filter.label, filter.key]));
  const filterLabelByKey = new Map(filters.map((filter) => [filter.key, filter.label]));
  const items = normalizeItems(
    raw.items,
    locale,
    baseUrl,
    filterKeys,
    filterKeyByLabel,
    filterLabelByKey,
    filters
  );

  return {
    title: toText(raw.title),
    description: toText(raw.description),
    filters,
    items,
  };
}

export async function getDocumentsSeo(locale: Locale): Promise<{
  title: string;
  description: string;
}> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) {
    return { title: "", description: "" };
  }

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_documents_page`,
      {
        headers: { Authorization: authToken, Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getDocumentsSeo] fetch failed", error);
    return { title: "", description: "" };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getDocumentsSeo] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return { title: "", description: "" };
  }

  const json = await res.json().catch(() => null);
  const raw: ApiDocumentsContent | null =
    json?.message?.documents?.[locale] ??
    json?.documents?.[locale] ??
    null;

  if (!raw) return { title: "", description: "" };

  return {
    title: toText(raw.title),
    description: toText(raw.description),
  };
}
