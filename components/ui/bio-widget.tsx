import { profile } from "@/lib/data";

export function BioWidget() {
  return (
    <div className="flex h-full w-[380px] flex-col rounded-3xl border border-hairline bg-paper p-6 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)]">
      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
        WHAT I'M INTO
      </span>
      <div className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-ink">
        <p>{profile.bio}</p>
        <p className="text-ink-muted">
          Always open to exploring new ideas, creative collaborations, and opportunities.
        </p>
      </div>
    </div>
  );
}
