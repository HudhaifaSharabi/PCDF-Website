"use client";

import { cn } from "../../lib/utils";

type LoadingOverlayProps = {
  isVisible: boolean;
  dir: "rtl" | "ltr";
};

export function LoadingOverlay({ isVisible, dir }: LoadingOverlayProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center",
        isVisible ? "loading-fade-in" : "loading-fade-out pointer-events-none"
      )}
      aria-hidden={!isVisible}
      aria-busy={isVisible}
      aria-live="polite"
      aria-label="Loading"
      role="status"
      dir={dir}
      data-dir={dir}
    >
      <div className="absolute inset-0 bg-white" />
      
      <div className="relative flex flex-col items-center justify-center h-full w-full">
        <div className="relative h-auto w-[min(70vw,180px)] sm:w-[min(50vw,200px)] md:w-[220px] lg:w-[240px]">
          <img
            src="/logo-light.png"
            alt="PCF Logo"
            className="h-auto w-full object-contain"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
