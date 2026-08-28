"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experiences, stack } from "@/lib/data";

export function Experience() {
  const [showAll, setShowAll] = useState(false);

  const displayedExperiences = showAll ? experiences : experiences.slice(0, 3);

  return (
    <section id="experiences" className="py-20">
      {/* Section Header */}
      <div className="mb-14 border-b border-hairline pb-4">
        <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-ink">
          EXPERIENCES
        </h2>
      </div>

      {/* Experience Timeline List */}
      <div className="divide-y divide-hairline">
        {displayedExperiences.map((exp, index) => (
          <div
            key={exp.role + exp.company + index}
            className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-8 first:pt-0"
          >
            {/* Period Column */}
            <div className="sm:col-span-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-faint">
                {exp.period}
              </span>
            </div>

            {/* Role, Company & Bullet Points Details */}
            <div className="sm:col-span-8">
              <h3 className="font-display text-lg font-bold text-ink">
                {exp.role}
              </h3>
              <p className="font-mono text-xs font-medium text-signal">
                {exp.company}
              </p>

              {/* Bullet Points */}
              <ul className="mt-3.5 space-y-2 text-[14px] leading-relaxed text-ink-muted">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint/60" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Skill Tags */}
              {exp.skills && exp.skills.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-hairline bg-paper-raised/50 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Read More / Expand Button with Down Arrow */}
      {experiences.length > 3 && (
        <div className="mt-8 flex justify-center border-t border-hairline/60 pt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink shadow-sm transition hover:bg-paper-raised hover:border-signal hover:text-signal active:scale-95"
          >
            <span>
              {showAll ? "Show less" : `Read more (${experiences.length - 3} more experiences)`}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                showAll ? "rotate-180 text-signal" : "group-hover:translate-y-0.5"
              }`}
            />
          </button>
        </div>
      )}

      {/* Core Tech Stack */}
      <div className="mt-16 rounded-3xl border border-hairline bg-paper-raised/40 p-6 sm:p-8">
        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-faint">
          SKILLS & TECHNOLOGIES
        </h3>
        <div className="mt-6 space-y-4">
          {stack.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 items-baseline gap-2 sm:grid-cols-[180px_1fr] sm:gap-4"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {group.category}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink shadow-2xs transition hover:border-signal/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
