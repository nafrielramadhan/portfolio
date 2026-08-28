"use client";

import { motion, useDragControls } from "framer-motion";
import { GripVertical } from "lucide-react";
import { ReactNode, type RefObject } from "react";

export function DraggableWidget({
  children,
  left,
  top,
  rotate = 0,
  delay = 0,
  constraintsRef,
  className = "",
  tint = "bg-paper",
  padded = true,
}: {
  children: ReactNode;
  left: number | string;
  top: number | string;
  rotate?: number;
  delay?: number;
  constraintsRef: RefObject<HTMLElement | null>;
  className?: string;
  tint?: string;
  padded?: boolean;
}) {
  const controls = useDragControls();

  return (
    <motion.div
      drag
      dragControls={controls}
      dragListener={false}
      dragConstraints={constraintsRef}
      dragMomentum={false}
      dragElastic={0.1}
      whileDrag={{ scale: 1.03, cursor: "grabbing", zIndex: 30 }}
      initial={{ opacity: 0, rotate: rotate - 4 }}
      animate={{ opacity: 1, rotate }}
      transition={{ duration: 0.5, delay }}
      className={`absolute touch-none select-none overflow-hidden rounded-2xl border border-hairline shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.14)] ${tint} ${className}`}
      style={{ left, top }}
      role="group"
      aria-label="Widget — draggable"
    >
      <div
        onPointerDown={(e) => controls.start(e)}
        className="flex cursor-grab items-center justify-center border-b border-hairline/60 py-1 active:cursor-grabbing"
      >
        <GripVertical className="h-3 w-3 rotate-90 text-ink-faint" />
      </div>
      <div className={padded ? "p-3.5" : ""}>{children}</div>
    </motion.div>
  );
}
