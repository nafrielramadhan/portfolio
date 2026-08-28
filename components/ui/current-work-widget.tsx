import { profile } from "@/lib/data";

export function CurrentWorkWidget() {
  return (
    <div className="flex h-full w-[380px] flex-col justify-between rounded-3xl border border-[#00694D]/15 bg-[#D6FFF4] p-6 shadow-[0_1px_2px_rgba(0,105,77,0.04),0_12px_32px_-10px_rgba(0,105,77,0.12)]">
      <div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#00694D]/75">
          CURRENT WORK
        </span>
        <h3 className="mt-4 font-display text-[22px] font-bold leading-snug text-[#00694D]">
          {profile.currentWork}
        </h3>
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#00694D]/60">
        Cohort 9 | 2026
      </p>
    </div>
  );
}
