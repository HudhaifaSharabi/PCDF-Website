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
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading"
      role="status"
      dir={dir}
      data-dir={dir}
    >
      <div className="flex flex-col items-center gap-4">
        <img
          src="/logo-dark.png"
          alt="PCF Logo"
          className="h-auto w-[min(70vw,180px)] sm:w-[min(50vw,200px)] md:w-[220px] lg:w-[240px]"
          loading="eager"
          decoding="async"
          draggable={false}
        />
       
      </div>
    </div>
  );
}
