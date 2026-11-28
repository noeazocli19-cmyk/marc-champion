"use client";

import * as React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight, Briefcase, Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { aboutParagraphs, bioInfo, carouselImages } from "@/lib/data";
import { Reveal } from "@/components/portfolio/section-header";

const infoIcons: Record<string, React.ElementType> = {
  "map-pin": MapPin,
  briefcase: Briefcase,
  mail: Mail,
};

export function About() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    onSelect();
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  // Défilement automatique doux du carrousel
  React.useEffect(() => {
    if (!api) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => api.scrollNext(), 4500);
    return () => clearInterval(id);
  }, [api]);

  return (
    <section id="a-propos" className="py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="rounded-[2.5rem] border border-border bg-card p-6 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
              {/* Colonne texte */}
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-signal">
                  <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
                  À propos
                </p>
                <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                  Une passion pour transmettre, inspirer et accompagner.
                </h2>

                <div className="mt-8 max-h-[22rem] space-y-4 overflow-y-auto pr-4 text-[15px] leading-relaxed text-muted-foreground [scrollbar-width:thin] md:max-h-none">
                  {aboutParagraphs.map((p, i) => (
                    <p key={i} className={cn(i === 0 && "text-foreground")}>
                      {p}
                    </p>
                  ))}
                </div>

                {/* Informations */}
                <ul className="mt-10 space-y-5">
                  {bioInfo.map((info) => {
                    const Icon = infoIcons[info.icon] ?? MapPin;
                    return (
                      <li key={info.label} className="flex items-center gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-signal/50 text-signal">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            {info.label}
                          </p>
                          <p className="text-[15px] font-medium">
                            {info.value}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href="#activites"
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-signal-foreground transition-all hover:brightness-110"
                >
                  Voir mes activités
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Colonne carrousel */}
              <div className="flex flex-col justify-center">
                <Carousel
                  setApi={setApi}
                  opts={{ loop: true }}
                  className="w-full"
                >
                  <div className="relative">
                    <CarouselContent>
                      {carouselImages.map((img) => (
                        <CarouselItem key={img.src}>
                          <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border">
                            <Image
                              src={img.src}
                              alt={`${img.title} — ${img.category}`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-16">
                              <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                                {img.category}
                              </p>
                              <figcaption className="mt-1 text-lg font-semibold text-white">
                                {img.title}
                              </figcaption>
                            </div>
                          </figure>
                        </CarouselItem>
                      ))}
                    </CarouselContent>

                    {/* Contrôles ronds */}
                    <div className="absolute right-4 top-4 z-10 flex gap-2">
                      <button
                        onClick={() => api?.scrollPrev()}
                        aria-label="Image précédente"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur transition-all hover:bg-signal hover:text-signal-foreground"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => api?.scrollNext()}
                        aria-label="Image suivante"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur transition-all hover:bg-signal hover:text-signal-foreground"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </Carousel>

                {/* Puces de navigation */}
                <div className="mt-6 flex justify-center gap-2">
                  {carouselImages.map((img, i) => (
                    <button
                      key={img.src}
                      onClick={() => api?.scrollTo(i)}
                      aria-label={`Aller à l'image ${i + 1}`}
                      className={cn(
                        "h-2 rounded-full transition-all duration-300",
                        current === i
                          ? "w-7 bg-signal"
                          : "w-2 bg-border hover:bg-muted-foreground"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
