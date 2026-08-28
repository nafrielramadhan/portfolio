import { stack } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="py-16">
      <div className="mb-8 border-b border-hairline pb-3">
        <h2 className="font-display text-lg font-semibold tracking-tight">
          About
        </h2>
      </div>

      <div className="space-y-4 text-[15px] leading-relaxed text-ink-muted">
        <p>
          Tell a bit about your journey as a developer — where you started,
          what you love building, and what excites you about software.
        </p>
        <p>
          You can also add context: where you currently work, your primary focus
          areas (frontend, backend, fullstack), or notable achievements.
        </p>
      </div>

      <div className="mt-10 space-y-5">
        {stack.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-[100px_1fr] items-baseline gap-4 sm:grid-cols-[120px_1fr]"
          >
            <span className="font-mono text-[12px] uppercase tracking-wide text-ink-faint">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-hairline bg-paper-raised/50 px-2 py-0.5 font-mono text-[12px] text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
