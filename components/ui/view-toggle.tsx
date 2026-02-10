"use client";

import { LayoutGrid, List } from "lucide-react";
import { cn } from "../../lib/utils"; // Assuming cn exists, usually in lib/utils or similar. If not, I'll use template literals


interface ViewToggleProps {
  view: "grid" | "list";
  setView: (view: "grid" | "list") => void;
}

export function ViewToggle({ view, setView }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-bg p-1 rounded-lg border border-border">
      <button
        onClick={() => setView("grid")}
        className={cn(
          "p-2 rounded-md transition-all hover:text-primary",
          view === "grid"
            ? "bg-surface text-primary shadow-sm"
            : "text-muted hover:bg-surface/70"
        )}
        aria-label="Grid View"
      >
        <LayoutGrid size={20} />
      </button>
      <button
        onClick={() => setView("list")}
        className={cn(
          "p-2 rounded-md transition-all hover:text-primary",
          view === "list"
            ? "bg-surface text-primary shadow-sm"
            : "text-muted hover:bg-surface/70"
        )}
        aria-label="List View"
      >
        <List size={20} />
      </button>
    </div>
  );
}
