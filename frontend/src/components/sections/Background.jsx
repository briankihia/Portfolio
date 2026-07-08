import React from "react";
import Eyebrow from "../common/Eyebrow";
import PlateFrame from "../common/PlateFrame";
import { DISCIPLINES, LOCATION, COORDS, TIMELINE } from "../../constants/portfolioData";

export default function Background() {
  return (
    <section id="background" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Eyebrow className="mb-4">01 · Background &amp; Working Style</Eyebrow>
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-[var(--ink)] md:text-4xl">
          An engineer who thinks in systems, not screens.
        </h2>

        <div className="mt-6 flex flex-wrap gap-x-2 gap-y-2 border-y border-[var(--line)] py-4 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          {DISCIPLINES.map((d, i) => (
            <React.Fragment key={d}>
              <span>{d}</span>
              {i < DISCIPLINES.length - 1 && <span className="text-[var(--accent)]">·</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-[var(--ink-muted)] md:text-[17px]">
            <p>
              I am an engineer who thinks in systems, not screens. I architect
              the software foundations that businesses actually run their
              operations on: predictive system monitors, intelligent
              institutional RAG pipelines, and high-integrity proximity
              security protocols.
            </p>
            <p>
              I care about the code contract underneath and the clean layout
              a user touches in equal measure. Four-plus years of shipping
              production applications, most recently as founder and lead
              engineer at Systiq, where I build the enterprise systems the
              company runs on.
            </p>
            <p>
              I'm currently completing a B.Sc. in Mathematics and Computer
              Science at Jomo Kenyatta University of Agriculture and
              Technology (JKUAT), Class of 2026 — the theoretical grounding
              behind the systems work.
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink)]">
              / Brian Kihia Kiama · Founder &amp; Lead Engineer, Systiq
            </p>
          </div>

          <div className="space-y-8">
            <PlateFrame className="p-6" corner="Vitals">
              <div className="space-y-5 font-mono text-[13px]">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">Currently</div>
                  <div className="mt-1 text-[var(--ink)]">Founder &amp; Lead Engineer</div>
                  <div className="text-[var(--ink-muted)]">Systiq</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">Education</div>
                  <div className="mt-1 text-[var(--ink)]">B.Sc. Mathematics &amp; Computer Science</div>
                  <div className="text-[var(--ink-muted)]">JKUAT · Class of 2026</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">Based in</div>
                  <div className="mt-1 text-[var(--ink)]">{LOCATION}</div>
                  <div className="text-[var(--ink-muted)]">{COORDS}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">Open to</div>
                  <div className="mt-1 text-[var(--ink)]">Full-Stack · AI Engineering · Software Developer</div>
                </div>
              </div>
            </PlateFrame>

            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Through the years
              </div>
              <ol className="space-y-3 border-l border-[var(--line-strong)] pl-5">
                {TIMELINE.map((t, i) => (
                  <li key={`${t.year}-${i}`} className="relative text-sm text-[var(--ink-muted)]">
                    <span className="absolute -left-[25px] top-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
                    <span className="font-mono text-[var(--ink)]">{t.year}</span> · {t.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
