import React from "react";

export default function Eyebrow({ children, className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-6 bg-[var(--line-strong)]" />
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        {children}
      </span>
    </div>
  );
}
