"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { LoadingOverlay } from "./LoadingOverlay";
import { usePageReady } from "./usePageReady";

const MIN_DISPLAY_MS = 450;
const HARD_TIMEOUT_MS = 8000;

type LoadingProviderProps = {
  children: React.ReactNode;
};

export function LoadingProvider({ children }: LoadingProviderProps) {
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const routeKey = useMemo(() => {
    const params = searchParams?.toString();
    return params ? `${pathname}?${params}` : pathname;
  }, [pathname, searchParams]);

  const isAr = pathname.startsWith("/ar");
  const dir = isAr ? "rtl" : "ltr";
  const pageReady = usePageReady(routeKey, { timeoutMs: HARD_TIMEOUT_MS });

  const [isVisible, setIsVisible] = useState(true);
  const isVisibleRef = useRef(isVisible);
  const startRef = useRef<number>(performance.now());
  const hideTimeoutRef = useRef<number | null>(null);
  const awaitingRouteChangeRef = useRef(false);
  const navTimeoutRef = useRef<number | null>(null);
  const timedOutRef = useRef(false);

  useEffect(() => {
    isVisibleRef.current = isVisible;
  }, [isVisible]);

  const startLoading = useCallback(() => {
    if (hideTimeoutRef.current !== null) {
      window.clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    startRef.current = performance.now();
    setIsVisible(true);
  }, []);

  const beginNavigation = useCallback(() => {
    awaitingRouteChangeRef.current = true;
    timedOutRef.current = false;
    startLoading();

    if (navTimeoutRef.current !== null) {
      window.clearTimeout(navTimeoutRef.current);
    }
    navTimeoutRef.current = window.setTimeout(() => {
      timedOutRef.current = true;
      awaitingRouteChangeRef.current = false;
      console.warn(
        `[LoadingOverlay] Timed out after ${HARD_TIMEOUT_MS}ms waiting for navigation.`
      );
      setIsVisible(false);
    }, HARD_TIMEOUT_MS);
  }, [startLoading]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.hasAttribute("data-no-loader")) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      const url = new URL(href, window.location.href);
      const current = new URL(window.location.href);

      if (url.origin !== current.origin) return;
      if (url.pathname === current.pathname && url.search === current.search) {
        return;
      }

      beginNavigation();
    };

    const handlePopState = () => beginNavigation();

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [beginNavigation]);

  useEffect(() => {
    awaitingRouteChangeRef.current = false;
    if (navTimeoutRef.current !== null) {
      window.clearTimeout(navTimeoutRef.current);
      navTimeoutRef.current = null;
    }
    if (!timedOutRef.current && !isVisibleRef.current) {
      startLoading();
    }
    timedOutRef.current = false;
  }, [routeKey, startLoading]);

  useEffect(() => {
    if (!pageReady) return;
    if (awaitingRouteChangeRef.current) return;

    const elapsed = performance.now() - startRef.current;
    const remaining = Math.max(MIN_DISPLAY_MS - elapsed, 0);

    if (hideTimeoutRef.current !== null) {
      window.clearTimeout(hideTimeoutRef.current);
    }

    hideTimeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, remaining);

    return () => {
      if (hideTimeoutRef.current !== null) {
        window.clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
    };
  }, [pageReady, routeKey]);

  return (
    <>
      <LoadingOverlay isVisible={isVisible} dir={dir} />
      {children}
    </>
  );
}
