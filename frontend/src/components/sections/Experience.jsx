import React from "react";
import Eyebrow from "../common/Eyebrow";
import { ROLES } from "../../constants/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Eyebrow className="mb-4">02 · Engineering Experience</Eyebrow>
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-[var(--ink)] md:text-4xl">
          Four-plus years shipping production systems.
        </h2>

        <div className="mt-14 space-y-16">
          {ROLES.map((role) => (
            <div key={role.roman} className="grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-[100px_1fr]">
              <div>
                <div className="font-serif text-4xl text-[var(--accent)]">{role.roman}</div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                  {role.period}
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[var(--ink)]">{role.title}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  {role.org}
                </p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-muted)]">
                  {role.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                  {role.highlights.map((h) => (
                    <div key={h.label} className="bg-[var(--paper2)] p-6">
                      <div className="font-serif text-lg text-[var(--ink)]">{h.label}</div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{h.detail}</p>
                      <div className="mt-4 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                        {h.stat}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
