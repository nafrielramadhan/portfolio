"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { IntroWidget } from "@/components/ui/intro-widget";
import { BioWidget } from "@/components/ui/bio-widget";
import { PhotoWidget } from "@/components/ui/photo-widget";
import { CurrentWorkWidget } from "@/components/ui/current-work-widget";
import { NowPlayingWidget } from "@/components/ui/now-playing-widget";
import { FlappyBirdWidget } from "@/components/ui/widgets/flappy-bird-widget";
import { DigitalDrawingWidget } from "@/components/ui/widgets/digital-drawing-widget";
// Temporarily disabled widgets:
// import { TodoWidget } from "@/components/ui/widgets/todo-widget";
// import { WritingWidget } from "@/components/ui/widgets/writing-widget";
// import { PetPhotoWidget } from "@/components/ui/widgets/pet-photo-widget";
// import { ChangelogWidget } from "@/components/ui/widgets/changelog-widget";
import { DraggableSticker } from "@/components/ui/draggable-sticker";

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse Drag-to-Scroll support for canvas background
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // Avoid dragging the canvas if user is interacting with stickers, buttons, inputs, links, or game
    if (target.closest("button, input, a, pre, [role='img']")) return;

    if (!containerRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="relative w-full overflow-hidden border-b border-hairline bg-[#F8F9FB] py-8 select-none">
      {/* Background Art Cutting Mat Pattern (Clean White & Grey Grid) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.065) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.065) 1px, transparent 1px),
            linear-gradient(to right, rgba(0, 0, 0, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
        }}
      />

      {/* Horizontal Scroll / Drag Bento Container */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`flex w-full overflow-x-auto py-6 pb-12 transition-colors ${isMouseDown ? "cursor-grabbing" : "cursor-grab"
          } scrollbar-none [&::-webkit-scrollbar]:hidden`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          paddingLeft: "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))",
          paddingRight: "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))",
        }}
      >
        <div className="flex shrink-0 items-stretch gap-7">
          {/* Column 1: Intro & Short Bio + Nafriel Character Sticker */}
          <div className="flex flex-col justify-between gap-6">
            <motion.div
              whileHover={{ y: -4, rotate: -0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <IntroWidget />
              {/* Star Sticker */}
              <DraggableSticker
                src="/stickers/obj_star_Nero_AI_Image_Upscaler_Anime.png"
                alt="Star sticker"
                size={58}
                initialRotate={14}
                className="-top-4 -left-4"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -4, rotate: 0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <BioWidget />
              {/* Karakter Nafriel sticker near Short Bio / About card */}
              <DraggableSticker
                src="/stickers/karakter_nafriel.png"
                alt="Karakter Nafriel"
                size={115}
                initialRotate={-6}
                className="-top-12 -right-6 z-40"
              />
            </motion.div>
          </div>

          {/* Column 2: Photo & Now Listening */}
          <div className="flex flex-col justify-between gap-6">
            <motion.div
              whileHover={{ y: -4, rotate: 0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <PhotoWidget />
              {/* Flower sticker */}
              <DraggableSticker
                src="/stickers/obj_flower_Nero_AI_Image_Upscaler_Anime.png"
                alt="Flower sticker"
                size={66}
                initialRotate={-12}
                className="-top-4 -left-4"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -4, rotate: -0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <NowPlayingWidget />
              {/* Strawberry sticker */}
              <DraggableSticker
                src="/stickers/obj_strawberry_Nero_AI_Image_Upscaler_Anime.png"
                alt="Strawberry sticker"
                size={60}
                initialRotate={16}
                className="-bottom-3 -right-3"
              />
            </motion.div>
          </div>

          {/* Column 3: Current Work & Flappy Bird */}
          <div className="flex flex-col justify-between gap-6">
            <motion.div
              whileHover={{ y: -4, rotate: -0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <CurrentWorkWidget />
              {/* Paw black & white sticker */}
              <DraggableSticker
                src="/stickers/paw_blackwhite.png"
                alt="Paw sticker"
                size={54}
                initialRotate={16}
                className="-top-4 -right-2"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -4, rotate: 0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <FlappyBirdWidget />
              {/* Fish Winner sticker */}
              <DraggableSticker
                src="/stickers/fish_winner.png"
                alt="Fish sticker"
                size={68}
                initialRotate={14}
                className="-top-8 -left-3"
              />
            </motion.div>
          </div>

          {/* Column 4: Digital Drawing Frame Widget */}
          <div className="flex flex-col justify-start">
            <motion.div
              whileHover={{ y: -4, rotate: 0.5, transition: { duration: 0.2 } }}
              className="relative"
            >
              <DigitalDrawingWidget />
              {/* Basketball sticker on frame */}
              <DraggableSticker
                src="/stickers/obj_basketball_Nero_AI_Image_Upscaler_Anime_Face.png"
                alt="Basketball anime sticker"
                size={70}
                initialRotate={-14}
                className="-top-4 -right-3"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Cutting Mat Ruler Scale Guide */}
      <div className="pointer-events-none absolute inset-x-0 bottom-1.5 flex justify-between px-8 font-mono text-[9px] font-medium text-ink-faint/50 select-none">
        <span>| 0</span>
        <span>| 10</span>
        <span>| 20</span>
        <span>| 30</span>
        <span>| 40</span>
        <span>| 50</span>
        <span>| 60</span>
        <span>| 70</span>
        <span>| 80</span>
        <span>| 90</span>
        <span>| 100 (cm)</span>
      </div>
    </section>
  );
}
