"use client";

import { useEffect, useState } from "react";

type PageReadyOptions = {
  timeoutMs?: number;
};

const DEFAULT_TIMEOUT_MS = 8000;

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

const isInViewport = (element: HTMLElement) => {
  const rect = element.getBoundingClientRect();
  return (
    rect.bottom > 0 &&
    rect.right > 0 &&
    rect.top < window.innerHeight &&
    rect.left < window.innerWidth
  );
};

const isCriticalImage = (img: HTMLImageElement) =>
  img.dataset.critical === "true" || img.getAttribute("data-critical") === "true";

const waitForImage = (img: HTMLImageElement) => {
  if (img.complete) {
    if (img.naturalWidth === 0) return Promise.resolve();
    if (typeof img.decode === "function") {
      return img.decode().catch(() => undefined);
    }
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    const done = () => resolve();
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
};

const waitForCriticalImages = async () => {
  const main = document.querySelector("main");
  if (!main) return;

  const images = Array.from(main.querySelectorAll("img")).filter(
    (img) => isCriticalImage(img) || isInViewport(img)
  );

  if (!images.length) return;

  await Promise.allSettled(images.map((img) => waitForImage(img)));
};

export function usePageReady(routeKey: string, options: PageReadyOptions = {}) {
  const [ready, setReady] = useState(false);
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  useEffect(() => {
    let cancelled = false;
    let timeoutId: number | null = null;

    setReady(false);

    const run = async () => {
      await nextFrame();
      await nextFrame();

      if ("fonts" in document && document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Ignore font readiness failures.
        }
      }

      await waitForCriticalImages();
    };

    const timeoutPromise = new Promise<"timeout">((resolve) => {
      timeoutId = window.setTimeout(() => resolve("timeout"), timeoutMs);
    });

    void Promise.race([run().then(() => "ready" as const), timeoutPromise]).then(
      (result) => {
        if (cancelled) return;
        if (result === "timeout") {
          console.warn(
            `[LoadingOverlay] Timed out after ${timeoutMs}ms waiting for page readiness.`
          );
        }
        setReady(true);
      }
    );

    return () => {
      cancelled = true;
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [routeKey, timeoutMs]);

  return ready;
}
