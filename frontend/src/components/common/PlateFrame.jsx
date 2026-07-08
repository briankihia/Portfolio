import React from "react";

export default function PlateFrame({ children, corner, className = "" }) {
  return (
    <div className={`relative border border-[var(--line)] bg-[var(--paper2)] ${className}`}>
      <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[var(--accent)]" />
      <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-[var(--accent)]" />
      <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[var(--accent)]" />
      <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[var(--accent)]" />
      {corner && (
        <span className="absolute right-3 top-3 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
          {corner}
        </span>
      )}
      {children}
    </div>
  );
}
