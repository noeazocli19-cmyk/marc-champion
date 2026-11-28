"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { activities, activityCategories } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/portfolio/section-header";

export function Activities() {
  const [filter, setFilter] = React.useState("Tous");

  const visible =
    filter === "Tous"
      ? activities
      : activities.filter((a) => a.category === filter);

  return (
    <section id="activites" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Activités"
          title="Des engagements et des activités qui me passionnent."
          description="Découvrez les différents domaines dans lesquels je mets mes compétences, mon expérience et ma passion au service des autres."
        />

        {/* Filtres */}
        <Reveal className="mt-10 flex flex-wrap items-center gap-3" delay={0.1}>
          {activityCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm transition-all",
                filter === cat
                  ? "border-signal bg-signal font-medium text-signal-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:border-border hover:bg-secondary hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Cartes d'activités */}
        <motion.ul layout className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((activity, i) => (
              <motion.li
                layout
                key={activity.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br p-6 transition-transform duration-500 sm:p-8",
                    activity.gradient
                  )}
                >
                  {/* En-tête de carte */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-white">
                        {activity.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/60">
                        {activity.category} · Engagement au Bénin
                      </p>
                    </div>
                    <p className="hidden max-w-[180px] text-right text-xs text-white/50 sm:block">
                      {activity.description.slice(0, 64)}…
                    </p>
                  </div>

                  {/* Visuel */}
                  <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
                    <Image
                      src={activity.image}
                      alt={`${activity.title} — ${activity.isRealPhoto ? "photographie de Marc NOUGBOAKIN" : "illustration de l'activité"}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Pied de carte */}
                  <div className="mt-6 flex items-end justify-between gap-4">
                    <p className="text-xs text-white/60">{activity.caption}</p>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-signal group-hover:text-white">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </article>

                {/* Mots-clés sous la carte */}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {activity.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
