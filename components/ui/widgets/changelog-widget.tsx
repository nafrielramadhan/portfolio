import { GitCommit } from "lucide-react";
import { latestChangelog } from "@/lib/data";

export function ChangelogWidget() {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-paper px-4 py-3 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_8px_24px_-8px_rgba(21,23,27,0.08)]">
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold text-ink">
          {latestChangelog.title}
        </p>
        <p className="font-mono text-[11px] text-ink-faint">
          {latestChangelog.date}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="rounded-full bg-paper-raised px-2.5 py-1 font-mono text-[10px] font-bold text-ink">
          {latestChangelog.version}
        </span>
        <div className="flex items-center text-signal">
          <GitCommit className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
