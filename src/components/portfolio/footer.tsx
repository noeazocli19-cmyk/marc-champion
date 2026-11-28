"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowUp,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import {
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/portfolio/brand-icons";

export function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { key: "whatsapp", label: "WhatsApp", href: siteConfig.socials.whatsapp, Icon: WhatsAppIcon },
    { key: "tiktok", label: "TikTok", href: siteConfig.socials.tiktok, Icon: TikTokIcon },
    { key: "facebook", label: "Facebook", href: siteConfig.socials.facebook, Icon: Facebook },
    { key: "linkedin", label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: Linkedin },
    { key: "instagram", label: "Instagram", href: siteConfig.socials.instagram, Icon: Instagram },
    { key: "youtube", label: "YouTube", href: siteConfig.socials.youtube, Icon: Youtube },
  ].filter((s) => s.href);

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="container-x py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marque */}
          <div>
            <a href="#top" className="flex items-center gap-3">
              <Image
                src="/images/marc-logo.png"
                alt="Logo MN de Marc NOUGBOAKIN"
                width={44}
                height={44}
                className="rounded-xl object-cover"
              />
              <span className="font-brand text-lg font-bold tracking-tight">
                Marc NOUGBOAKIN
                <span className="text-signal">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              {siteConfig.tagline}
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
                    >
                      <s.Icon className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Navigation */}
          <nav aria-label="Plan du site">
            <p className="text-sm font-semibold">Navigation</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-signal" />
                {siteConfig.email ? (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all transition-colors hover:text-foreground"
                  >
                    {siteConfig.email}
                  </a>
                ) : (
                  "E-mail à compléter — via le formulaire"
                )}
              </li>
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-signal" />
                {siteConfig.whatsappDisplay ? (
                  <a
                    href={siteConfig.socials.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                ) : (
                  "Numéro à compléter"
                )}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-signal" />
                {siteConfig.location}
              </li>
              <li>Ouvert aux collaborations éducatives et culturelles</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Barre de copyright */}
      <div className="border-t border-border">
        <div className="container-x">
          <div className="flex flex-col items-center justify-between gap-3 py-6 pr-14 sm:flex-row sm:pr-8">
            <p className="text-center text-xs text-muted-foreground sm:text-left">
              © {year} Marc NOUGBOAKIN. Tous droits réservés.
            </p>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-signal"
            >
              Retour en haut
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
