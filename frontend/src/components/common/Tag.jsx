import React from "react";

export default function Tag({ children }) {
  return (
    <span className="rounded-sm border border-[var(--line-strong)] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
      {children}
    </span>
  );
}
