import React from "react";
import Image from "next/image";
import * as LucideIcons from "lucide-react";
import { cn } from "../lib/utils";

interface DynamicIconProps {
  nameOrUrl: string | null;
  className?: string;
  alt?: string;
  strokeWidth?: number;
}

export function DynamicIcon({ nameOrUrl, className, alt = "", strokeWidth = 1.5 }: DynamicIconProps) {
  if (!nameOrUrl) return null;

  // Check if it's an image URL (starts with /, http, https)
  if (
    nameOrUrl.startsWith("/") ||
    nameOrUrl.startsWith("http://") ||
    nameOrUrl.startsWith("https://") ||
    nameOrUrl.endsWith(".svg") ||
    nameOrUrl.endsWith(".png") ||
    nameOrUrl.endsWith(".jpg") ||
    nameOrUrl.endsWith(".jpeg") ||
    nameOrUrl.endsWith(".webp")
  ) {
    return (
      <div className={cn("relative flex items-center justify-center overflow-hidden", className)}>
        <Image
          src={nameOrUrl.startsWith("/") ? `https://admin.pcfyemen.org${nameOrUrl}` : nameOrUrl}
          alt={alt || "Icon"}
          fill
          className="object-contain"
        />
      </div>
    );
  }

  // Otherwise, assume it's a Lucide Icon name
  // Note: Lucide icon names are PascalCase (e.g., Compass, Shield)
  // Convert kebab-case or lowercase to PascalCase
  const pascalName = nameOrUrl
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');

  const IconComponent = (LucideIcons as any)[pascalName];

  if (!IconComponent) {
    console.warn(`Lucide icon '${pascalName}' (from '${nameOrUrl}') not found.`);
    return null;
  }

  return <IconComponent className={className} strokeWidth={strokeWidth} />;
}
