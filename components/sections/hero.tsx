"use client";

import { useRef } from "react";
import { profile } from "@/lib/data";
import { StatusLine } from "@/components/ui/status-line";
import { DraggableWidget } from "@/components/ui/draggable-widget";
import { IntroWidget } from "@/components/ui/intro-widget";
import { BioWidget } from "@/components/ui/bio-widget";
import { PhotoWidget } from "@/components/ui/photo-widget";
import { CurrentWorkWidget } from "@/components/ui/current-work-widget";
import { NowPlayingWidget } from "@/components/ui/now-playing-widget";

export function Hero() {
  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const mobileCanvasRef = useRef<HTMLDivElement>(null);

  return (
    <section className="pb-16 pt-14 sm:pt-20">
      <div>
        <p className="font-mono text-[13px] uppercase tracking-widest text-ink-muted">
          {profile.role}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-muted">
          {profile.tagline}
        </p>
        <div className="mt-8">
          <StatusLine />
        </div>
      </div>

      {/* Widget canvas */}
      <div className="mt-10 w-full">
        <p className="mb-3 px-1 font-mono text-[11px] uppercase tracking-wide text-ink-faint">
          drag the cards around ↴
        </p>

        {/* Desktop: kartu tersebar lebar, bisa digeser jauh ke kanan */}
        <div
          ref={desktopCanvasRef}
          className="relative hidden h-[640px] rounded-2xl border border-dashed border-hairline/70 lg:block"
        >
          <DraggableWidget constraintsRef={desktopCanvasRef} left="2%" top="4%" rotate={-2} delay={0.15} className="w-[380px]">
            <IntroWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={desktopCanvasRef} left="2%" top="52%" rotate={1} delay={0.55} className="w-72">
            <BioWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={desktopCanvasRef} left="46%" top="4%" rotate={2} delay={0.3} padded={false} className="w-64">
            <PhotoWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={desktopCanvasRef} left="76%" top="8%" rotate={-1} delay={0.4} tint="bg-amber-bg" className="w-64">
            <CurrentWorkWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={desktopCanvasRef} left="46%" top="66%" rotate={-2} delay={0.65} className="w-80">
            <NowPlayingWidget />
          </DraggableWidget>
        </div>

        {/* Mobile / tablet: ditumpuk vertikal, tetap bisa digeser */}
        <div
          ref={mobileCanvasRef}
          className="relative h-[1050px] rounded-2xl border border-dashed border-hairline/70 sm:h-[820px] lg:hidden"
        >
          <DraggableWidget constraintsRef={mobileCanvasRef} left="4%" top="2%" rotate={-2} delay={0.15} className="w-[86%] sm:w-80">
            <IntroWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={mobileCanvasRef} left="4%" top="24%" rotate={2} delay={0.3} padded={false} className="w-64 sm:w-72">
            <PhotoWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={mobileCanvasRef} left="4%" top="52%" rotate={1} delay={0.45} className="w-[86%] sm:w-80">
            <BioWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={mobileCanvasRef} left="4%" top="72%" rotate={-1} delay={0.55} tint="bg-amber-bg" className="w-[86%] sm:w-80">
            <CurrentWorkWidget />
          </DraggableWidget>
          <DraggableWidget constraintsRef={mobileCanvasRef} left="4%" top="88%" rotate={-2} delay={0.65} className="w-[86%] sm:w-80">
            <NowPlayingWidget />
          </DraggableWidget>
        </div>
      </div>
    </section>
  );
}
