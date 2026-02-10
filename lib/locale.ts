import type { Locale } from "../data/content";

export const locales = ["ar", "en"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function isExternalHref(href: string) {
  return /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//");
}

export function withLocale(locale: Locale, path: string) {
  if (!path || isExternalHref(path)) {
    return path;
  }

  if (path.startsWith(`/${locale}`)) {
    return path;
  }

  if (path === "/") {
    return `/${locale}`;
  }

  if (path.startsWith("/")) {
    return `/${locale}${path}`;
  }

  if (path.startsWith("#")) {
    return `/${locale}${path}`;
  }

  return `/${locale}/${path}`;
}

export function stripLocaleFromPathname(pathname: string) {
  if (!pathname.startsWith("/")) {
    return `/${pathname}`;
  }

  const segments = pathname.split("/");
  if (segments.length > 1 && isLocale(segments[1])) {
    const rest = `/${segments.slice(2).join("/")}`;
    return rest === "/" ? "/" : rest.replace(/\/+$/, "");
  }

  return pathname;
}

export function replaceLocaleInPathname(pathname: string, locale: Locale) {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalized.split("/");

  if (segments.length > 1 && isLocale(segments[1])) {
    segments[1] = locale;
    return segments.join("/") || "/";
  }

  return `/${locale}${normalized}`;
}
