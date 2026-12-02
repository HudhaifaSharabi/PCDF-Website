import "server-only";
import { getFrappeConfig } from "./frappe-config";

export type NavbarItem = {
  id?: string;
  label: string;
  mode: "link" | "dropdown";
  href?: string;
  targetBlank?: 0 | 1;
  children?: NavbarItem[];
};

export async function getNavbar(locale: "ar" | "en"): Promise<NavbarItem[]> {
  const { baseUrl, headers } = getFrappeConfig();

  const url = `${baseUrl}/api/method/simsaar_site.api.get_navbar?locale=${encodeURIComponent(
    locale
  )}`;

  let res: Response;
  try {
    res = await fetch(url, {
      headers,
      next: { revalidate: 60 },
    });
  } catch (error) {
    console.error("[getNavbar] fetch failed", error);
    return [];
  }

  // مهم جدًا: لو Frappe رجّع 401/403/500 لا تسكت
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`[getNavbar] FRAPPE ${res.status}: ${text || res.statusText}`);
    return [];
  }

  const json = await res.json().catch(() => null);
  if (!json) return [];

  // ✅ هنا التصحيح الحقيقي
  const items = json?.message?.items ?? [];

  if (Array.isArray(items) && items.length > 0) return items as NavbarItem[];



  return [];
}


