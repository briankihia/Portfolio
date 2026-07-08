import React from "react";
import Eyebrow from "../common/Eyebrow";
import PlateFrame from "../common/PlateFrame";

export default function FieldNotes() {
  return (
    <section id="field-notes" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Eyebrow className="mb-4">02 · Field Notes</Eyebrow>
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-[var(--ink)] md:text-4xl">
          Two studies in how a system takes shape.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
          Diagrams sketched the way I actually plan a build — the rough shape
          first, then the wiring that makes it hold.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <PlateFrame corner="A.01 // Sketch" className="p-6">
            <svg viewBox="0 0 400 260" className="w-full">
              <circle cx="80" cy="60" r="26" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <circle cx="220" cy="40" r="18" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <circle cx="320" cy="110" r="22" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
              <circle cx="150" cy="160" r="30" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <circle cx="300" cy="210" r="16" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <path d="M100 70 L205 45 M232 50 L305 100 M170 175 L285 195 M120 145 L215 55 M170 185 L300 205"
                stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 4" fill="none" />
              <circle cx="80" cy="60" r="2.5" fill="var(--ink)" />
              <circle cx="220" cy="40" r="2.5" fill="var(--ink)" />
              <circle cx="320" cy="110" r="2.5" fill="var(--accent)" />
              <circle cx="150" cy="160" r="2.5" fill="var(--ink)" />
              <circle cx="300" cy="210" r="2.5" fill="var(--ink)" />
            </svg>
            <div className="mt-4 border-t border-[var(--line)] pt-4">
              <h3 className="font-serif text-lg text-[var(--ink)]">The Rough Shape</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                Every build starts as loose nodes and dotted guesses at how
                they connect — kept loose on purpose, until one connection
                proves itself load-bearing.
              </p>
            </div>
          </PlateFrame>

          <PlateFrame corner="A.02 // Wiring" className="p-6">
            <svg viewBox="0 0 400 260" className="w-full">
              <rect x="40" y="40" width="70" height="40" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <rect x="170" y="30" width="70" height="40" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
              <rect x="300" y="60" width="70" height="40" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <rect x="100" y="150" width="70" height="40" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <rect x="240" y="170" width="70" height="40" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <path d="M110 60 H170 M240 50 H300 M135 150 V90 M275 170 V100 M170 60 L200 150"
                stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" />
            </svg>
            <div className="mt-4 border-t border-[var(--line)] pt-4">
              <h3 className="font-serif text-lg text-[var(--ink)]">The Load-Bearing Wall</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                One module gets promoted to the center of the system. Everything
                else is built to survive that module changing shape later.
              </p>
            </div>
          </PlateFrame>
        </div>
      </div>
    </section>
  );
}
