"use client";

import * as React from "react";
import { ArrowRight, Facebook, Mail, MapPin, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data";
import {
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/portfolio/brand-icons";
import { Reveal } from "@/components/portfolio/section-header";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const emptyForm: FormState = { name: "", email: "", subject: "", message: "" };

function validate(form: FormState): Partial<FormState> {
  const errors: Partial<FormState> = {};
  if (form.name.trim().length < 2) errors.name = "Veuillez indiquer votre nom.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  if (form.message.trim().length < 10)
    errors.message = "Votre message doit contenir au moins 10 caractères.";
  return errors;
}

export function Contact() {
  const [form, setForm] = React.useState<FormState>(emptyForm);
  const [errors, setErrors] = React.useState<Partial<FormState>>({});
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Une erreur est survenue.");
      }
      setSent(true);
      setForm(emptyForm);
      toast.success("Message envoyé !", {
        description:
          "Merci pour votre message. Marc reviendra vers vous dès que possible.",
      });
    } catch (err) {
      toast.error("Envoi impossible", {
        description:
          err instanceof Error
            ? err.message
            : "Veuillez réessayer dans quelques instants.",
      });
    } finally {
      setSending(false);
    }
  }

  const socialChips = [
    {
      label: "WhatsApp",
      href: siteConfig.socials.whatsapp,
      Icon: WhatsAppIcon,
    },
    {
      label: "TikTok",
      href: siteConfig.socials.tiktok,
      Icon: TikTokIcon,
    },
    {
      label: "Facebook",
      href: siteConfig.socials.facebook,
      Icon: Facebook,
    },
  ].filter((chip) => chip.href);

  const contactRows = [
    {
      icon: Mail,
      label: "Adresse e-mail",
      value:
        siteConfig.email ||
        "Coordonnée à compléter — écrivez via le formulaire",
      href: siteConfig.email ? `mailto:${siteConfig.email}` : undefined,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value:
        siteConfig.whatsappDisplay || "Coordonnée à compléter ultérieurement",
      href: siteConfig.whatsapp
        ? `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}`
        : undefined,
    },
    {
      icon: MapPin,
      label: "Localisation",
      value: `${siteConfig.location}, Afrique de l'Ouest`,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* Carte gauche : informations */}
          <Reveal>
            <div className="flex h-full flex-col rounded-[2.5rem] border border-border bg-card p-8 sm:p-10">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-signal">
                <span
                  className="h-2 w-2 rounded-full bg-signal"
                  aria-hidden="true"
                />
                Contact
              </p>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.6rem] md:leading-[1.1]">
                Échangeons autour de vos projets.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                Vous souhaitez collaborer, organiser un événement, bénéficier
                d&apos;une formation ou échanger autour d&apos;une initiative
                éducative et culturelle ? Je serais ravi de vous écouter.
              </p>

              <div className="mt-auto pt-10">
                <ul className="space-y-5">
                  {contactRows.map((row) => {
                    const content = (
                      <div className="flex items-center gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-signal text-signal-foreground">
                          <row.icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            {row.label}
                          </p>
                          <p className="text-[15px] font-medium">{row.value}</p>
                        </div>
                      </div>
                    );
                    return (
                      <li key={row.label}>
                        {row.href ? (
                          <a
                            href={row.href}
                            target={row.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="block rounded-2xl transition-opacity hover:opacity-80"
                          >
                            {content}
                          </a>
                        ) : (
                          content
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Réseaux sociaux réels */}
                {socialChips.length > 0 && (
                  <div className="mt-9 border-t border-border pt-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Retrouvez-moi en ligne
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {socialChips.map((chip) => (
                        <a
                          key={chip.label}
                          href={chip.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${chip.label} — ouvre dans un nouvel onglet`}
                          className="inline-flex items-center gap-2.5 rounded-full border border-border px-4 py-2.5 text-sm text-muted-foreground transition-all hover:border-signal hover:bg-signal hover:text-signal-foreground"
                        >
                          <chip.Icon className="h-4 w-4" />
                          {chip.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Carte droite : formulaire */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2.5rem] border border-border bg-card p-8 sm:p-10">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Parlons de votre projet
              </h3>

              {sent ? (
                <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-signal/40 bg-signal/5 px-8 py-16 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-signal text-signal-foreground">
                    <Mail className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xl font-semibold">
                    Votre message a bien été envoyé.
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Merci d&apos;avoir pris le temps d&apos;écrire. Une réponse
                    vous parviendra dès que possible.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-8 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-sm font-medium"
                      >
                        Nom
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Votre nom"
                        value={form.name}
                        onChange={update("name")}
                        aria-invalid={!!errors.name}
                        className={cn(
                          "w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal focus:ring-2 focus:ring-signal/25",
                          errors.name ? "border-destructive" : "border-input"
                        )}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">{errors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-sm font-medium"
                      >
                        Adresse e-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="vous@exemple.com"
                        value={form.email}
                        onChange={update("email")}
                        aria-invalid={!!errors.email}
                        className={cn(
                          "w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal focus:ring-2 focus:ring-signal/25",
                          errors.email ? "border-destructive" : "border-input"
                        )}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="text-sm font-medium">
                      Sujet <span className="text-muted-foreground">(facultatif)</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Formation musicale, événement, collaboration…"
                      value={form.subject}
                      onChange={update("subject")}
                      className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal focus:ring-2 focus:ring-signal/25"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-sm font-medium">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      placeholder="Décrivez votre projet ou votre demande…"
                      rows={6}
                      value={form.message}
                      onChange={update("message")}
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full resize-none rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal focus:ring-2 focus:ring-signal/25",
                        errors.message ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex items-center gap-3 rounded-full bg-signal py-2 pl-6 pr-2 text-sm font-semibold text-signal-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {sending ? "Envoi en cours…" : "Envoyer le message"}
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-signal transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
