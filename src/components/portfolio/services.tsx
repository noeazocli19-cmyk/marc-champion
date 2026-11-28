"use client";

import { GraduationCap, Music, Mic, Sparkles } from "lucide-react";
import { services } from "@/lib/data";
import { Reveal } from "@/components/portfolio/section-header";

const icons: Record<string, React.ElementType> = {
  graduation: GraduationCap,
  music: Music,
  mic: Mic,
  sparkles: Sparkles,
};

export function Services() {
  return (
    <section id="services" className="py-24 md:py-28" aria-label="Services">
      <div className="container-x">
        <Reveal>
          <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Services
          </p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = icons[service.icon] ?? Sparkles;
              return (
                <Reveal key={service.title} delay={i * 0.08} as="li">
                  <div className="group h-full rounded-[1.5rem] border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal/50">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-signal/40 text-signal transition-colors group-hover:bg-signal group-hover:text-signal-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
