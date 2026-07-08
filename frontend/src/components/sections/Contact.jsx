import React, { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Eyebrow from "../common/Eyebrow";
import PlateFrame from "../common/PlateFrame";
import { EMAIL, LOCATION, COORDS, SOCIALS } from "../../constants/portfolioData";

export default function Contact() {
  const [inquiryType, setInquiryType] = useState("Full-Stack Role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !note.trim()) {
      alert("Please fill in all fields before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry: ${inquiryType} from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Inquiry Type: ${inquiryType}\n\n` +
      `Message:\n${note}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Eyebrow className="mb-4">05 · Contact &amp; Availability</Eyebrow>
        <h2 className="max-w-2xl font-serif text-4xl font-medium leading-tight text-[var(--ink)] md:text-6xl">
          Let&rsquo;s build something good.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--ink-muted)]">
          Open to Full-Stack, AI Engineering, or Software Developer roles
          where deep system ownership matters. Based in {LOCATION}.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr]">
          <PlateFrame corner="Send a note" className="p-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                  Inquiry type
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["Full-Stack Role", "AI Engineering", "Contract", "Other"].map((t) => {
                    const isSelected = inquiryType === t;
                    return (
                      <span
                        key={t}
                        onClick={() => setInquiryType(t)}
                        className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ${
                          isSelected
                            ? "border-[var(--accent)] text-[var(--ink)] bg-[var(--accent)]/10"
                            : "border-[var(--line-strong)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {t}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full border-b border-[var(--line-strong)] bg-transparent pb-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full border-b border-[var(--line-strong)] bg-transparent pb-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                  Note
                </label>
                <textarea
                  rows={3}
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="mt-2 w-full resize-none border-b border-[var(--line-strong)] bg-transparent pb-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  placeholder="What are you building?"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 font-mono text-xs uppercase tracking-widest text-[var(--paper)] transition-colors duration-200 hover:bg-transparent hover:text-[var(--ink)] cursor-pointer"
              >
                Send message
                <ArrowUpRight size={14} />
              </button>
            </form>
          </PlateFrame>

          <div className="flex flex-col justify-between gap-10">
            <div>
              <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Correspondence
              </div>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group flex items-center justify-between border-b border-[var(--line)] pb-3 text-[var(--ink)]"
                  >
                    <span className="flex items-center gap-3">
                      <Mail size={16} className="text-[var(--ink-muted)]" />
                      <span>
                        <div className="text-sm font-medium">Email</div>
                        <div className="font-mono text-xs text-[var(--ink-muted)] break-all">{EMAIL}</div>
                      </span>
                    </span>
                    <ArrowUpRight size={16} className="text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </a>
                </li>
                {SOCIALS.map(({ label, href, icon: Icon, handle }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between border-b border-[var(--line)] pb-3 text-[var(--ink)]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={16} className="text-[var(--ink-muted)]" />
                        <span>
                          <div className="text-sm font-medium">{label}</div>
                          <div className="font-mono text-xs text-[var(--ink-muted)] break-all">{handle}</div>
                        </span>
                      </span>
                      <ArrowUpRight size={16} className="text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-3 pb-1 text-[var(--ink)]">
                  <MapPin size={16} className="text-[var(--ink-muted)]" />
                  <span>
                    <div className="text-sm font-medium">Located</div>
                    <div className="font-mono text-xs text-[var(--ink-muted)]">
                      {LOCATION} · {COORDS}
                    </div>
                  </span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[var(--line)] pt-6 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
              Open · Full-Stack · AI Engineering · Software Developer · {new Date().getFullYear()}, accepting inquiries
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
