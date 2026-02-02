"use client";

export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={
        "bg-sidebar border-sidebar-border flex flex-row items-center rounded-full border px-4"
      }
    >
      {children}
    </div>
  );
}
