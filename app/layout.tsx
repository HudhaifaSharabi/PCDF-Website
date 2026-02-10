import { headers } from "next/headers";
// import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "../lib/utils";
import { defaultLocale, isLocale } from "../lib/locale";
import { LoadingProvider } from "../components/loading/LoadingProvider";

// const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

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
      <body
        className={cn(
          "min-h-screen bg-bg text-text antialiased"
        )}
      >
        <LoadingProvider>{children}</LoadingProvider>
      </body>
    </html>
  );
}
