"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

/** Bouton flottant de contact, avec bulle d'invitation, comme sur la référence. */
export function ChatWidget() {
  const [showBubble, setShowBubble] = React.useState(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 2500);
    const hide = setTimeout(() => setShowBubble(false), 14000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hide);
    };
  }, []);

  const goToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[260px] rounded-2xl border border-border bg-card p-4 pr-8 text-sm shadow-2xl shadow-black/40"
            role="status"
          >
            <button
              onClick={() => setShowBubble(false)}
              aria-label="Masquer le message"
              className="absolute right-2.5 top-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <p className="leading-snug text-foreground/90">
              Une question sur mon parcours ou mes activités ?{" "}
              <button
                onClick={goToContact}
                className="font-semibold text-signal hover:underline"
              >
                Discutons-en !
              </button>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={goToContact}
        aria-label="Poser une question à Marc"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-signal text-signal-foreground shadow-xl shadow-signal/30 transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}
