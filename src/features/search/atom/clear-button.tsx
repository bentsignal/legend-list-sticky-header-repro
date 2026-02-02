"use client";

import { X } from "lucide-react";
import { useSearchStore } from "../store";

export function ClearButton() {
  const setSearchTerm = useSearchStore((s) => s.setSearchTerm);
  const hideButton = useSearchStore((s) => s.searchTerm.length === 0);
  if (hideButton) return null;
  return (
    <button
      type="button"
      className="text-sidebar-foreground cursor-pointer py-2 pl-2"
      onClick={() => setSearchTerm("")}
    >
      <X className="size-4" />
    </button>
  );
}
