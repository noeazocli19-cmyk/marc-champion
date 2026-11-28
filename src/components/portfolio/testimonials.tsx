"use client";

import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/portfolio/section-header";

export function Testimonials() {
  return (
    <section id="temoignages" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Témoignages"
          title="Ce que les autres retiennent de mon engagement."
          description="Des retours sincères de personnes qui côtoient Marc au quotidien dans ses activités éducatives, musicales et événementielles."
        />

        <ul className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-signal/40">
                <div className="flex items-start justify-between">
                  <Quote className="h-8 w-8 text-signal" aria-hidden="true" />
                  <div
                    className="flex gap-1"
                    aria-label="Appréciation : 5 étoiles"
                  >
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4 fill-signal text-signal"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-6 text-[15px] leading-relaxed text-foreground/90">
                  « {t.quote} »
                </blockquote>

                <figcaption className="mt-auto pt-7">
                  <div className="border-t border-border pt-5">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-signal text-sm font-semibold text-signal-foreground"
                        aria-hidden="true"
                      >
                        {t.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{t.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
