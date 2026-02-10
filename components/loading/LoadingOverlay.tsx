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
      <div className="absolute inset-0 bg-bg/85 backdrop-blur-md" />
      <div className="loading-vignette absolute inset-0" aria-hidden="true" />

      <div className="relative flex flex-col items-center gap-4 text-center">
        <div className="loading-logo-stage">
          <div className="loading-logo-float">
            <div className="loading-logo-tilt loading-logo-shine">
              <div className="relative h-auto w-[min(70vw,180px)] sm:w-[min(50vw,200px)] md:w-[220px] lg:w-[240px]">
                <img
                  src="/logo-light.png"
                  alt="PCF Logo"
                  className="loading-logo-scale h-auto w-full object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
