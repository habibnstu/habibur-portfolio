"use client";

import { projects, type ProjectType } from "@/data/projects";
import { Reveal } from "./Section";

const count = (type: ProjectType) => projects.filter((p) => p.type === type).length;

const stats = [
  { value: String(count("professional contribution")), label: "Professional projects" },
  { value: String(count("personal project")), label: "Personal projects" },
  { value: "788", label: "Hours of .NET training" },
  { value: "Web + Mobile", label: "ASP.NET Core, React, React Native" },
];

/** Key numbers right under the hero, for a quick first read. */
export default function Stats() {
  return (
    <section aria-label="Highlights" className="mx-auto max-w-6xl px-5 pb-4 sm:px-8">
      <Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end bg-surface p-5 sm:p-6">
              <dt className="mt-1 text-[13px] leading-snug text-muted">{s.label}</dt>
              <dd className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
