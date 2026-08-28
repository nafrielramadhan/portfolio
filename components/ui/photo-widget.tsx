import Image from "next/image";
import { Check } from "lucide-react";
import { profile } from "@/lib/data";

export function PhotoWidget() {
  return (
    <div className="relative aspect-[4/5] w-[270px] overflow-hidden rounded-3xl border border-hairline bg-paper-raised shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.14)]">
      {/* Real Profile Photo */}
      <Image
        src="/photos/headShot.JPG"
        alt={profile.name}
        fill
        sizes="270px"
        className="object-cover transition-transform duration-500 hover:scale-105"
        priority
      />

      {/* Subtle bottom gradient overlay for readability if needed */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Location / Monogram Badge bottom left */}
      <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-xl border border-white/30 bg-paper/90 px-2.5 py-1 shadow-sm backdrop-blur-xs">
        <span className="h-2 w-2 rounded-full bg-live" />
        <span className="font-mono text-[10px] font-bold text-ink">
          {profile.location}
        </span>
      </div>
    </div>
  );
}
