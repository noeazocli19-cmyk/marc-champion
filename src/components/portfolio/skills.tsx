"use client";

import { cn } from "@/lib/utils";
import { skills } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/portfolio/section-header";

export function Skills() {
  return (
    <section id="competences" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Compétences"
          title="Des compétences au service de la connaissance et de la créativité."
          description="Un savoir-faire construit sur le terrain, regroupé par domaine d'engagement."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal as="li" key={group.name} delay={i * 0.08}>
              <article
                className={cn(
                  "flex h-full flex-col rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1",
                  group.highlighted
                    ? "border-signal bg-signal text-signal-foreground"
                    : "border-border bg-card hover:border-signal/40"
                )}
              >
                <p
                  className={cn(
                    "text-sm",
                    group.highlighted ? "text-white/85" : "text-muted-foreground"
                  )}
                >
                  {group.name}
                </p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-tight">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      group.highlighted ? "text-white/80" : "text-muted-foreground"
                    )}
                  >
                    {group.skills.length > 1 ? "compétences" : "compétence"}
                  </span>
                </p>

                <div
                  className={cn(
                    "my-6 h-px w-full",
                    group.highlighted ? "bg-white/25" : "bg-border"
                  )}
                />

                <ul className="space-y-3.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full",
                          group.highlighted ? "bg-white" : "bg-signal"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm",
                          group.highlighted
                            ? "text-white/95"
                            : "text-foreground/90"
                        )}
                      >
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
