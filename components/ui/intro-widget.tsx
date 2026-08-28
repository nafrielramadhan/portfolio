import { profile } from "@/lib/data";

export function IntroWidget() {
  return (
    <div className="flex h-full w-[380px] flex-col justify-between rounded-3xl border border-hairline bg-paper p-6 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)]">
      <div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
          ABOUT
        </span>
        <h2 className="mt-4 font-display text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[28px]">
          {profile.name} is a{" "}
          <span className="text-signal">{profile.role.replace(/\?+/g, "")}</span>{" "}
          {profile.headline}
        </h2>
      </div>
    </div>
  );
}
