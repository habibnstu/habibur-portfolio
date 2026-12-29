"use client";

import { Code2, Database, Layers3, Plug, Server, Smartphone, Cpu } from "lucide-react";
import { skillCategories } from "@/data/skills";
import Section, { Chip, Reveal, tones, type Tone } from "./Section";

const meta: Record<string, { icon: typeof Code2; tone: Tone }> = {
  "Backend & APIs": { icon: Server, tone: "grape" },
  "Web Frontend": { icon: Layers3, tone: "sky" },
  Mobile: { icon: Smartphone, tone: "coral" },
  Database: { icon: Database, tone: "sun" },
  Integrations: { icon: Plug, tone: "mint" },
  "Languages & Tools": { icon: Code2, tone: "sky" },
};

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Grouped by area, with the projects where I used them." icon={Cpu} tone="coral">
      <div className="grid gap-4 sm:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const m = meta[cat.title] ?? { icon: Code2, tone: "sky" as Tone };
          const t = tones[m.tone];
          const Icon = m.icon;
          return (
            <Reveal key={cat.title} delay={i * 0.05}>
              <div
                style={{ ["--tone" as string]: t.shadow }}
                className={`lift flex h-full flex-col rounded-xl border border-line bg-surface p-6 ${t.border}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-lg ${t.soft} ${t.text}`}>
                    <Icon size={19} />
                  </span>
                  <h3 className="font-bold text-ink">{cat.title}</h3>
                </div>
                <div className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                  {cat.skills.map((s, j) => (
                    <Chip key={s} tone={m.tone} index={j}>
                      {s}
                    </Chip>
                  ))}
                </div>
                {cat.learning && (
                  <p className="mt-4 text-[13px] text-muted">
                    <span className="font-semibold text-ink">Currently learning:</span> {cat.learning}
                  </p>
                )}
                {cat.usedIn && (
                  <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-muted">
                    <span className="font-semibold text-ink">Used in:</span> {cat.usedIn}
                  </p>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
