import * as React from "react"
import { cn } from "../../lib/utils"

export function ChildrenIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
      {...props}
    >
      {/* Boy head */}
      <circle cx="24" cy="22" r="8" />
      <path d="M20 14h8" />
      <path d="M24 14v-4" />
      {/* Girl head */}
      <circle cx="44" cy="22" r="8" />
      {/* Girl pigtails */}
      <path d="M51 22c2-2 4 0 4 3" />
      <path d="M37 22c-2-2-4 0-4 3" />
      {/* Boy body */}
      <path d="M12 48c0-8 6-15 14-15s14 7 14 15" />
      {/* Girl body */}
      <path d="M30 48c0-8 6-15 14-15s14 7 14 15" />
      {/* Smiles */}
      <path d="M21 24s1.5 1.5 4 0" />
      <path d="M41 24s1.5 1.5 4 0" />
      {/* Eyes */}
      <circle cx="21" cy="20" r="1" fill="currentColor" />
      <circle cx="27" cy="20" r="1" fill="currentColor" />
      <circle cx="41" cy="20" r="1" fill="currentColor" />
      <circle cx="47" cy="20" r="1" fill="currentColor" />
    </svg>
  )
}
