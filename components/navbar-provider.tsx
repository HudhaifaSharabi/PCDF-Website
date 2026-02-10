"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useLanguage } from "./language-provider";

export type NavbarItem = {
  id?: string;
  label: string;
  mode: "link" | "dropdown";
  href?: string;
  targetBlank?: 0 | 1;
  children?: NavbarItem[];
};

type NavbarContextValue = {
  items: NavbarItem[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

const NavbarContext = createContext<NavbarContextValue | undefined>(undefined);

async function fetchNavbarClient(locale: "ar" | "en"): Promise<NavbarItem[]> {
  const res = await fetch(`/api/simsaar/navbar?locale=${locale}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      json?.error || json?.message || `Navbar API failed (${res.status})`
    );
  }

  const data = json?.data ?? json?.message ?? json;
  return Array.isArray(data) ? data : [];
}

export function NavbarProvider({
  children,
  initialItems,
}: {
  children: React.ReactNode;
  initialItems: NavbarItem[];
}) {
  const { language } = useLanguage();
  const locale = (language === "en" ? "en" : "ar") as "ar" | "en";

  const [items, setItems] = useState<NavbarItem[]>(initialItems || []);
  const [isLoading, setIsLoading] = useState<boolean>(!initialItems?.length);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const next = await fetchNavbarClient(locale);
      if (next.length) setItems(next);
    } catch (e: any) {
      setError(e?.message || "Failed to load navbar");
      // مهم: ما نصفر items عشان ما يصير فلاش
    } finally {
      setIsLoading(false);
    }
  };

  // لو اللغة تتغير داخل نفس الصفحة
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const value = useMemo(
    () => ({ items, isLoading, error, refetch: load }),
    [items, isLoading, error]
  );

  return (
    <NavbarContext.Provider value={value}>{children}</NavbarContext.Provider>
  );
}

export function useNavbar() {
  const ctx = useContext(NavbarContext);
  if (!ctx) throw new Error("useNavbar must be used within NavbarProvider");
  return ctx;
}
