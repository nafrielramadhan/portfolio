"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";

const lines = [
  { cmd: "whoami", out: `${profile.name.toLowerCase().replace(/\s+/g, "_")}` },
  { cmd: "status --check", out: profile.available ? "available for work" : "currently booked" },
  { cmd: "locate", out: profile.location },
];

export function StatusLine() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Jakarta",
        }).format(new Date())
      );
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-lg border border-hairline bg-paper-raised/60 font-mono text-[13px] leading-relaxed">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
        <div className="flex items-center gap-2 text-ink-muted">
          <span
            className={`h-2 w-2 rounded-full ${
              profile.available ? "bg-live" : "bg-ink-faint"
            }`}
          />
          {profile.available ? "online" : "offline"}
        </div>
        <span className="text-ink-faint">{time ?? "--:--"} WIB</span>
      </div>
      <div className="px-4 py-3">
        {lines.map((line, i) => (
          <motion.div
            key={line.cmd}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 * i + 0.2, duration: 0.4 }}
          >
            <span className="text-signal">$</span>{" "}
            <span className="text-ink-muted">{line.cmd}</span>
            <div className="pl-3 text-ink">→ {line.out}</div>
          </motion.div>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 * lines.length + 0.3 }}
          className="mt-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-signal"
          aria-hidden
        />
      </div>
    </div>
  );
}
