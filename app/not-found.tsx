"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Home } from "lucide-react";

export default function GlobalNotFound() {
  const params = useParams();
  const locale = (params?.locale as string) === "en" ? "en" : "ar";

  const title = locale === "ar" ? "الصفحة غير موجودة" : "Page Not Found";
  const title2 = locale === "ar" ? "404 - Page Not Found" : "404 - الصفحة غير موجودة";
  const buttonText = locale === "ar" ? "العودة للرئيسية" : "Back to Home";

  return (
    <div className="flex min-h-[85vh] flex-col items-center justify-center p-4">
      <div className="relative w-full w-[85vw] md:w-[70vw] max-w-6xl overflow-hidden rounded-[3rem] border border-primary/20 bg-surface p-12 text-center shadow-[0_20px_80px_-20px_rgba(var(--color-primary-rgb),0.3)] ring-1 ring-primary/10 dark:bg-surface/80 dark:backdrop-blur-2xl">
        {/* Background Blobs */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-bg shadow-inner ring-1 ring-border/50">
            <svg
              className="h-10 w-10 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          
          <h1 className="mb-2 text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            404
          </h1>
          
          <h2 className="mb-2 text-2xl font-bold text-text">{title}</h2>
          <h3 className="mb-6 text-xl font-medium text-muted">{title2}</h3>
          
          <p className="mb-10 max-w-lg text-muted text-lg leading-relaxed">
            We could not find the page you were looking for.
            <br />
            لم نتمكن من العثور على الصفحة التي تبحث عنها.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/ar"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-3 text-sm font-bold text-on-primary transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/25 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-bg"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Home className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                الرئيسية
              </span>
              <div className="absolute inset-0 -z-0 bg-gradient-to-r from-secondary to-primary opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
            <Link
              href="/en"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 border-primary/20 bg-transparent px-8 py-3 text-sm font-bold text-primary transition-all hover:border-primary/50 hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-bg"
            >
              <span className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Home
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
