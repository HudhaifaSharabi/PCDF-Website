import { headers } from "next/headers";
import { defaultLocale, isLocale } from "../lib/locale";

export default function Loading() {
  const headerList = headers();
  const headerLocale = headerList.get("x-locale");
  const locale =
    headerLocale && isLocale(headerLocale) ? headerLocale : defaultLocale;
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-bg/85 backdrop-blur-md"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading"
      role="status"
      dir={dir}
      data-dir={dir}
    >
      <div className="loading-vignette absolute inset-0" aria-hidden="true" />
      <div className="flex flex-col items-center gap-4">
        <img
          src="/logo-light.png"
          alt="PCF Logo"
          className="h-auto w-[min(70vw,180px)] sm:w-[min(50vw,200px)] md:w-[220px] lg:w-[240px]"
          loading="eager"
          decoding="async"
          draggable={false}
        />
        <div className="text-sm font-semibold text-text/80">
          {locale === "ar" ? "يرجا الانتظار" : "Please wait"}
        </div>
      </div>
    </div>
  );
}
