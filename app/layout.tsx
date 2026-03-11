import { headers } from "next/headers";
import type { Metadata } from "next";
import "./globals.css";
import { cn } from "../lib/utils";
import { defaultLocale, isLocale } from "../lib/locale";
import { LoadingProvider } from "../components/loading/LoadingProvider";
import { dinNextArabic, dinNextEnglish, expoArabic } from "../src/lib/fonts";

// ✅ Performance: Metadata optimization
export const metadata: Metadata = {
  metadataBase: new URL("https://test.pcfyemen.org"),
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
  }) {
  const headerList = headers();
  const headerLocale = headerList.get("x-locale");
  const locale =
    headerLocale && isLocale(headerLocale) ? headerLocale : defaultLocale;
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        {/* ✅ Performance: DNS prefetch & preconnect للـ Frappe backend */}
        <link rel="dns-prefetch" href="https://admin.pcfyemen.org" />
        <link rel="preconnect" href="https://admin.pcfyemen.org" crossOrigin="anonymous" />
        {/* ✅ Performance: Preload critical fonts */}
        <link
          rel="preload"
          href="/fonts/ExpoArabic-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/DINNextLTArabic-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/DINNextLTW23-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-bg text-text antialiased",
          expoArabic.variable,
          dinNextArabic.variable,
          dinNextEnglish.variable,
          locale === "ar" ? "font-body-ar" : "font-body-en"
        )}
      >
        <LoadingProvider>{children}</LoadingProvider>
      </body>
    </html>
  );
}
