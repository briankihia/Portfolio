import React from "react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "../common/Eyebrow";
import PlateFrame from "../common/PlateFrame";
import Tag from "../common/Tag";
import { PRODUCTS } from "../../constants/portfolioData";

export default function Products() {
  return (
    <section id="products" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Eyebrow className="mb-4">03 · Systems in Production</Eyebrow>
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-[var(--ink)] md:text-4xl">
          Systems & Architectures.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
          Infrastructure, enterprise intelligence, client platforms, and security-focused systems built end to end.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <PlateFrame key={p.plate} corner={p.plate} className="flex flex-col p-7">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: p.accent }}
                />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                  {p.status}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl text-[var(--ink)]">{p.name}</h3>
              <p className="mt-2 text-sm italic leading-relaxed text-[var(--ink-muted)]">
                &ldquo;{p.tagline}&rdquo;
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 font-mono text-[11px] text-[var(--ink-muted)]">
                <div>
                  <div className="uppercase tracking-widest text-[10px]">Role</div>
                  <div className="mt-0.5 text-[var(--ink)]">{p.role}</div>
                </div>
                <div>
                  <div className="uppercase tracking-widest text-[10px]">Period</div>
                  <div className="mt-0.5 text-[var(--ink)]">{p.period}</div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>

              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--ink)] transition-colors duration-200 hover:text-[var(--accent)]"
                >
                  View project <ArrowUpRight size={13} />
                </a>
              ) : (
                <div className="mt-6 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)] opacity-60">
                  {p.status.includes("Confidential") ? "Confidential Architecture" : "Client System"}
                </div>
              )}
            </PlateFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
