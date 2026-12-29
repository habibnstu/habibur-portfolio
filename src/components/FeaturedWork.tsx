"use client";

import { Check, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { featured } from "@/data/featured";
import Section, { Reveal, tones, toneAt } from "./Section";

export default function FeaturedWork() {
  return (
    <Section id="work" title="Selected work" intro="Four projects that show what I can build." icon={Star} tone="sun">
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => {
          const t = tones[toneAt(i)];
          return (
            <Reveal key={p.title} delay={i * 0.06}>
              <article
                style={{ ["--tone" as string]: t.shadow }}
                className={`lift relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 ${t.border}`}
              >
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.bar}`} />
                <span className={`self-start rounded px-2 py-0.5 text-xs font-bold ${t.chip}`}>{p.context}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-4 flex-1 space-y-2.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-ink/85">
                      <Check size={15} strokeWidth={3} className={`mt-1 flex-none ${t.text}`} />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-[13px] font-semibold text-muted">{p.tech.join(" · ")}</p>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 self-start text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    <FaGithub size={15} /> Source code
                  </a>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
