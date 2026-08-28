"use client";

import { useEffect, useState } from "react";
import { Link2 } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { label: "HOME", href: "#" },
  { label: "WORK", href: "#projects" },
  { label: "EXPERIENCES", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export function Nav() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Jakarta",
      }).format(new Date());
      setTimeStr(`ID ${formatted}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Left: Name */}
        <a
          href="#"
          className="font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:text-signal"
        >
          {profile.name}
        </a>

        {/* Center: Navigation Links */}
        <ul className="hidden sm:flex items-center gap-6 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Time & Connect Icon */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-ink-muted">
            {timeStr || "ID 09:00 AM"}
          </span>
        </div>
      </nav>
    </header>
  );
}
