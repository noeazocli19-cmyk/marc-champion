"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "article" | "header";
};

/** Apparition progressive au défilement, respectant prefers-reduced-motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduce) {
    const Tag = as as React.ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/** Titre de section : label discret + grand titre à gauche, description à droite. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "split",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "split" | "center";
}) {
  if (align === "center") {
    return (
      <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground mb-4">
            {eyebrow}
          </p>
        )}
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-muted-foreground md:text-lg">{description}</p>
        )}
      </Reveal>
    );
  }

  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-xl">
        {eyebrow && (
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-muted-foreground md:pb-1 md:text-[15px] md:leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
