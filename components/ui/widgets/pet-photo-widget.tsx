import { Sparkles } from "lucide-react";

export function PetPhotoWidget() {
  return (
    <div className="relative aspect-square w-32 overflow-hidden rounded-2xl border border-hairline bg-[linear-gradient(135deg,#F1F0EA_0%,#E2E1DA_50%,#C9E8D6_100%)] shadow-[0_1px_2px_rgba(21,23,27,0.04),0_8px_24px_-8px_rgba(21,23,27,0.08)]">
      {/* Visual illustration of pet / aesthetic gallery */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
        <span className="text-3xl">🐱</span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
          Cat & Co.
        </span>
      </div>

      <div className="absolute right-2 top-2 rounded-full bg-paper/80 p-1 backdrop-blur-xs">
        <Sparkles className="h-2.5 w-2.5 text-amber-500" />
      </div>
    </div>
  );
}
