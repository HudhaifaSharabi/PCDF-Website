import "server-only";

export type NavbarItem = {
  id?: string;
  label: string;
  mode: "link" | "dropdown";
  href?: string;
  targetBlank?: 0 | 1;
  children?: NavbarItem[];
};

export async function getNavbar(locale: "ar" | "en"): Promise<NavbarItem[]> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) return [];

  const url = `${baseUrl}/api/method/simsaar_site.api.get_navbar?locale=${encodeURIComponent(
    locale
  )}`;

  let res: Response;
  try {
    res = await fetch(url, {
      headers: {
        Authorization: authToken,
        Accept: "application/json",
      },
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


