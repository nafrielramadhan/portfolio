"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type StickerProps = {
  src: string;
  alt: string;
  className?: string;
  size?: number;
  initialRotate?: number;
  zIndex?: number;
};

export function DraggableSticker({
  src,
  alt,
  className = "",
  size = 76,
  initialRotate = 0,
  zIndex = 30,
}: StickerProps) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.15}
      onPointerDown={(e) => e.stopPropagation()}
      initial={{ rotate: initialRotate, scale: 1 }}
      whileHover={{
        scale: 1.12,
        rotate: initialRotate + (initialRotate >= 0 ? 6 : -6),
        cursor: "grab",
        transition: { type: "spring", stiffness: 400, damping: 15 },
      }}
      whileDrag={{
        scale: 1.22,
        rotate: initialRotate - 8,
        cursor: "grabbing",
        zIndex: 50,
      }}
      className={`absolute select-none touch-none filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] ${className}`}
      style={{ zIndex }}
      role="img"
      aria-label={`${alt} sticker (draggable)`}
    >
      <div className="relative pointer-events-none" style={{ width: size, height: size }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${size * 2}px`}
          className="object-contain"
          draggable={false}
          priority
        />
      </div>
    </motion.div>
  );
}
