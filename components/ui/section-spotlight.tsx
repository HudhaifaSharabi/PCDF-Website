"use client";

import React, { useRef } from "react";

export function SectionSpotlight({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    divRef.current.style.setProperty("--mouse-x", `${x}px`);
    divRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`group relative ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-50 transition-opacity duration-300 group-hover:opacity-100 opacity-0"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(23, 163, 221, 0.08), transparent 40%)`,
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
