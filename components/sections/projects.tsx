import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="py-20">
      {/* Section Title */}
      <div className="mb-14 border-b border-hairline pb-4">
        <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-ink">
          SELECTED WORKS
        </h2>
      </div>

      {/* Projects List: Sticky Left (Title, Tech, Read more) & 16:9 Right Cover */}
      <div className="space-y-24">
        {projects.map((p, idx) => (
          <div
            key={p.id}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14"
          >
            {/* Left Column: Sticky Title, Tech Stack, Read More */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              {/* Project Title */}
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl lg:text-[32px]">
                {p.name}
              </h3>

              {/* Project Description */}
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
                {p.description}
              </p>

              {/* Tech Stack Tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-hairline bg-paper-raised/60 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Read More Action */}
              <div className="mt-6">
                <a
                  href={p.readMoreHref || "#"}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition hover:text-signal"
                >
                  Read more <ArrowUpRight className="h-3.5 w-3.5 text-signal" />
                </a>
              </div>
            </div>

            {/* Right Column: 16:9 Aspect Ratio Project Cover */}
            <div className="lg:col-span-7">
              <div className="group relative aspect-video w-full overflow-hidden rounded-3xl border border-hairline bg-paper-raised shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.08)]">
                <Image
                  src={p.coverImage}
                  alt={p.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-102"
                  priority={idx === 0}
                  unoptimized
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
