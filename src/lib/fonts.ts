import localFont from "next/font/local";

export const expoArabic = localFont({
  src: [
    {
      path: "../../public/fonts/ExpoArabic-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-expo",
  display: "swap",
});

export const dinNextArabic = localFont({
  src: [
    {
      path: "../../public/fonts/DINNextLTArabic-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-din-ar",
  display: "swap",
});

export const dinNextEnglish = localFont({
  src: [
    {
      path: "../../public/fonts/DINNextLTW23-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-din-en",
  display: "swap",
});
