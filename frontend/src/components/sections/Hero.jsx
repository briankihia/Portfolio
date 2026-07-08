import React from "react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "../common/Eyebrow";
import { LOCATION, COORDS, STATS } from "../../constants/portfolioData";

export default function Hero() {
  return (
    <section id="top" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Eyebrow className="mb-6">Vol. 06 · Issue 2026</Eyebrow>

        <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[1.03] tracking-tight text-[var(--ink)] md:text-7xl">
          Brian Kihia Kiama
        </h1>
        <p className="mt-3 font-serif text-2xl italic text-[var(--ink-muted)] md:text-3xl">
          Full-Stack Systems Engineer &amp; Software Developer
        </p>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          I build production full-stack systems, autonomous AI agent
          workflows, and high-integrity infrastructure built for
          real-world scale.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 font-mono text-xs uppercase tracking-widest text-[var(--paper)] transition-colors duration-200 hover:bg-transparent hover:text-[var(--ink)]"
          >
            Get in touch
            <ArrowUpRight size={14} />
          </a>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            {LOCATION} · {COORDS}
          </span>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-3xl text-[var(--ink)]">
                {s.value}
                <span className="ml-1 font-mono text-sm text-[var(--accent)]">{s.suffix}</span>
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
