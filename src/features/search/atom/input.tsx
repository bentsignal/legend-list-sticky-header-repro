"use client";

import type { InputHTMLAttributes } from "react";

import { useSearchStore } from "../store";

export function Input({
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  const searchTerm = useSearchStore((s) => s.searchTerm);
  const setSearchTerm = useSearchStore((s) => s.setSearchTerm);
  return (
    <input
      className="text-sidebar-foreground placeholder:text-muted-foreground h-10 flex-1 bg-transparent px-4 outline-none"
      value={searchTerm}
      autoCorrect="off"
      autoCapitalize="off"
      autoComplete="off"
      placeholder="Search"
      onChange={(e) => setSearchTerm(e.target.value)}
      {...props}
    />
  );
}
