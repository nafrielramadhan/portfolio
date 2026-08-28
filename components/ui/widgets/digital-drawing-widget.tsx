"use client";

import { useState } from "react";
import { drawingsList } from "@/lib/data";

export function DigitalDrawingWidget() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const current = drawingsList[currentIdx] || drawingsList[0];

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % drawingsList.length);
  };

  return (
    <div
      onClick={handleNext}
      className="relative flex w-fit cursor-pointer flex-col rounded-3xl border border-hairline bg-paper p-4 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)] select-none transition-all duration-300 hover:shadow-md"
    >
      {/* Widget Header: Only "MY DRAWINGS" and "1/4" */}
      <div className="flex items-center justify-between gap-4 px-1 pb-2.5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink-faint">
          MY DRAWINGS
        </span>
        <span className="font-mono text-[10px] text-ink-faint">
          {currentIdx + 1}/{drawingsList.length}
        </span>
      </div>

      {/* Artwork Image Display: Dynamically adjusts to the natural proportions of each drawing */}
      <div className="relative overflow-hidden rounded-2xl flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.title || "Digital Drawing"}
          className="block max-h-[340px] max-w-[340px] min-h-[180px] w-auto h-auto object-contain rounded-2xl transition-transform duration-300 hover:scale-[1.02]"
          loading="eager"
        />
      </div>
    </div>
  );
}
