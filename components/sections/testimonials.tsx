"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section id="testimonials" className="py-16">
      <div className="mb-8 flex items-center justify-between border-b border-hairline pb-3">
        <h2 className="font-display text-lg font-semibold tracking-tight">
          In Their Words
        </h2>
        <span className="font-mono text-[12px] text-ink-faint">
          {index + 1} / {testimonials.length}
        </span>
      </div>

      <div className="relative min-h-[168px] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction >= 0 ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction >= 0 ? -24 : 24 }}
            transition={{ duration: 0.25 }}
          >
            <Quote className="h-5 w-5 text-signal" />
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink">
              {current.quote}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[11px] font-semibold text-paper">
                {current.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <p className="text-[13px] font-medium text-ink">
                  {current.name}
                </p>
                <p className="font-mono text-[11px] text-ink-muted">
                  {current.role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <button
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-signal hover:text-signal"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-signal hover:text-signal"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="ml-2 flex items-center gap-1.5">
          {testimonials.map((t, i) => (
            <button
              key={t.name + i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`View testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-4 bg-signal" : "w-1.5 bg-hairline"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
