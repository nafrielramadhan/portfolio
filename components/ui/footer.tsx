import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="py-8">
      <p className="font-mono text-[11px] text-ink-faint">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js.
      </p>
    </footer>
  );
}
