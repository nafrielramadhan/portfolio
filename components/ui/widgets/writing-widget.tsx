import { Hourglass, ArrowUpRight } from "lucide-react";
import { writings } from "@/lib/data";

export function WritingWidget() {
  return (
    <div className="flex w-[300px] flex-col rounded-3xl border border-hairline bg-paper p-5 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)]">
      <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        LATEST WRITING
      </span>

      <div className="mt-4 flex flex-col divide-y divide-hairline">
        {writings.map((item, idx) => (
          <div key={item.title} className={idx === 0 ? "pb-4" : "pt-4"}>
            <a
              href={item.href}
              className="group block font-display text-[15px] font-bold leading-snug text-ink transition hover:text-signal"
            >
              {item.title}
            </a>
            <p className="mt-2 text-[12px] leading-relaxed text-ink-muted line-clamp-2">
              {item.snippet}
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-ink-faint">
              <Hourglass className="h-3 w-3" />
              <span>{item.readTime}</span>
            </div>
          </div>
        ))}
      </div>

      <a
        href="#projects"
        className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl bg-paper-raised py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition hover:bg-hairline"
      >
        View All Writing <ArrowUpRight className="h-3 w-3" />
      </a>
    </div>
  );
}
