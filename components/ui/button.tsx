"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";
import React, { useRef } from "react";

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;
type NativeAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export interface ButtonProps extends Partial<NativeButtonProps & NativeAnchorProps> {
  variant?: "solid" | "outline" | "ghost";
  href?: string;
  className?: string;
  children?: React.ReactNode;
}

export function Button({
  className,
  variant = "solid",
  children,
  href,
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--x", `${x}px`);
    ref.current.style.setProperty("--y", `${y}px`);
  };

  // Base motion props
  const motionProps: HTMLMotionProps<any> = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    onMouseMove: handleMouseMove,
    ref: ref as any,
    className: cn(
      "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-sm font-bold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
      variant === "solid" &&
        "bg-brand-primary text-white shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/40",
      variant === "outline" &&
        "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5",
      variant === "ghost" &&
        "text-brand-primary hover:bg-brand-primary/10",
      className
    ),
  };

  const spotlightColor = variant === "solid" ? "rgba(255,255,255,0.2)" : "rgba(23, 163, 221, 0.15)";

  const content = (
    <>
      {/* Spotlight Overlay */}
      <span
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--x) var(--y), ${spotlightColor}, transparent 40%)`,
        }}
      />
      
      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center gap-2 text-inherit">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a href={href} {...(rest as any)} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={(rest.type as any) ?? "button"}
      {...(rest as any)}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
