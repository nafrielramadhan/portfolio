import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 text-center sm:py-28"
    >
      <p className="font-mono text-[12px] uppercase tracking-widest text-ink-faint">
        Made it this far?
      </p>
      <h2 className="mx-auto mt-3 max-w-md font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        If you're interested in collaborating on a project or just want to say
        hi, feel free to drop me an email.
      </h2>

      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-sm text-paper transition-transform hover:scale-[1.03]"
      >
        Say hello <ArrowUpRight className="h-4 w-4" />
      </a>

      <div className="mt-10 flex justify-center gap-5 border-t border-hairline pt-6 font-mono text-[13px] text-ink-muted">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" className="hover:text-ink">
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
