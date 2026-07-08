import React, { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { SECTIONS } from "../../constants/portfolioData";

export default function Masthead({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="font-serif text-lg font-semibold tracking-tight text-[var(--ink)]">
          Brian Kihia Kiama
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)]"
            >
              <span className="text-[var(--accent)]">{s.n}</span> {s.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDark((v) => !v)}
            className="flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--ink)]"
            aria-label="Toggle day/night"
          >
            {dark ? <Moon size={12} /> : <Sun size={12} />}
            {dark ? "Night" : "Day"}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-[var(--ink)] lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-3 border-t border-[var(--line)] px-6 py-5 lg:hidden">
          {SECTIONS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              onClick={() => setOpen(false)}
              className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]"
            >
              <span className="text-[var(--accent)]">{s.n}</span> {s.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
