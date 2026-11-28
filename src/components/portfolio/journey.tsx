"use client";

import { GraduationCap, Lightbulb, Music, Mic, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { journey, stats } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/portfolio/section-header";

const icons: Record<string, React.ElementType> = {
  graduation: GraduationCap,
  music: Music,
  mic: Mic,
  users: Users,
  lightbulb: Lightbulb,
};

export function Journey() {
  return (
    <section id="parcours" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Parcours"
          title="Mon parcours, une passion construite au fil du temps."
          description="Les différentes expériences qui ont façonné mon engagement dans l'éducation, la musique et la culture."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {journey.map((item, i) => {
            const Icon = icons[item.icon] ?? GraduationCap;
            return (
              <Reveal as="li" key={item.number} delay={i * 0.07}>
                <article
                  className={cn(
                    "group relative flex h-full flex-col rounded-[1.75rem] border bg-card p-7 transition-all duration-300 hover:-translate-y-1",
                    item.current
                      ? "border-signal/70 shadow-[0_0_40px_-12px_rgba(255,75,31,0.35)]"
                      : "border-border hover:border-signal/40"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-signal/50 text-signal transition-colors group-hover:bg-signal group-hover:text-signal-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-7 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    {item.period ? (
                      item.period
                    ) : (
                      <span className="italic opacity-80">
                        Dates à compléter
                      </span>
                    )}
                    {item.current && (
                      <span className="rounded-full bg-signal px-3 py-1 text-[11px] font-semibold text-signal-foreground">
                        Engagement actuel
                      </span>
                    )}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-signal">
                    {item.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ul>

        {/* Bannière de chiffres clés */}
        <Reveal className="mt-16">
          <div className="grid grid-cols-2 gap-8 rounded-[2.5rem] bg-signal px-8 py-12 text-signal-foreground sm:grid-cols-4 sm:py-14">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm text-white/85">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
