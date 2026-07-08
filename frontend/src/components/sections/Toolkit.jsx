import React from "react";
import Eyebrow from "../common/Eyebrow";
import { TOOLKIT } from "../../constants/portfolioData";

export default function Toolkit() {
  return (
    <section id="toolkit" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Eyebrow className="mb-4">05 · Technical Toolkit</Eyebrow>
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-[var(--ink)] md:text-4xl">
          The stack under the hood.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {TOOLKIT.map((cat) => (
            <div key={cat.id} className="bg-[var(--paper2)] p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                  {cat.id}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                  {cat.items.length} marks
                </span>
              </div>
              <h3 className="mt-3 font-serif text-lg text-[var(--ink)]">{cat.title}</h3>
              <ul className="mt-4 space-y-1.5 text-sm text-[var(--ink-muted)]">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--line-strong)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
