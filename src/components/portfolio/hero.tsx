"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Halo chaleureux derrière la photo */}
      <div
        aria-hidden="true"
        className="radial-glow absolute inset-0 -z-10"
      />

      {/* Colonne supérieure : 3 zones */}
      <div className="container-x flex flex-1 flex-col gap-8 pt-28 md:pt-32 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-6">
        {/* Gauche : badge + grand titre */}
        <div className="order-2 lg:order-1 lg:max-w-sm lg:pt-6">
          <motion.p
            {...fade(0.05)}
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 px-4 py-2 text-xs text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal"></span>
            </span>
            {siteConfig.badge}
          </motion.p>
          <motion.h1
            {...fade(0.15)}
            className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl"
          >
            {siteConfig.heroTitle}
          </motion.h1>
        </div>

        {/* Centre : photographie réelle de Marc */}
        <motion.div
          {...fade(0.1)}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative h-[300px] w-[240px] overflow-hidden rounded-t-[2rem] rounded-b-none border-x border-t border-border/60 sm:h-[360px] sm:w-[300px] lg:mt-4 lg:h-[500px] lg:w-[370px]">
            <Image
              src="/images/marc-portrait.png"
              alt="Photographie professionnelle de Marc NOUGBOAKIN"
              fill
              priority
              loading="eager"
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, 360px"
              className="object-cover object-top grayscale contrast-[1.02]"
            />
          </div>
        </motion.div>

        {/* Droite : intro + bouton */}
        <div className="order-3 flex flex-col items-start gap-6 lg:items-start lg:pt-6">
          <motion.p
            {...fade(0.25)}
            className="max-w-sm text-[15px] leading-relaxed text-muted-foreground"
          >
            {siteConfig.heroIntro}
          </motion.p>
          <motion.a
            {...fade(0.35)}
            href="#parcours"
            className="group inline-flex items-center gap-3 rounded-full bg-signal py-2 pl-2 pr-6 text-sm font-semibold text-signal-foreground transition-all hover:brightness-110"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-signal transition-transform group-hover:scale-105">
              <ArrowRight className="h-4 w-4" />
            </span>
            {siteConfig.heroCta}
          </motion.a>
        </div>
      </div>

      {/* Nom géant en arrière-plan, devant la photographie */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-4 select-none pb-8 sm:-mt-16 lg:-mt-20"
      >
        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 60 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="giant-name z-10 w-full text-center text-foreground/95"
        >
          {siteConfig.shortName}
        </motion.p>
      </div>
    </section>
  );
}
