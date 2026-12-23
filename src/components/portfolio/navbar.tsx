"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/lib/data";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const mobileLinks = [
  { label: "Accueil", href: "#top", icon: Home, activeKey: "" },
  { label: "Activités", href: "#activites", icon: BriefcaseBusiness, activeKey: "#activites" },
  { label: "Blog", href: "#blog", icon: BookOpen, activeKey: "#blog" },
  { label: "Vidéos", href: "#videos", icon: Video, activeKey: "#videos" },
  { label: "Contact", href: "#contact", icon: Mail, activeKey: "#contact" },
];

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme ? resolvedTheme === "dark" : true;

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "h-10 w-10 rounded-full border-border bg-transparent hover:bg-secondary",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </Button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState<string>("");
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy : met en évidence la section visible
  React.useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "top" ? "" : `#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["top", ...ids].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Navigation principale"
        className="container-x flex h-[72px] items-center justify-between gap-4"
      >
        {/* Logo textuel */}
        <a
          href="#top"
          className="flex items-center gap-1 font-brand text-lg font-bold tracking-tight"
        >
          <span>MARC NOUGBOAKIN</span>
          <span className="text-signal" aria-hidden="true">
            .
          </span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden max-w-[58vw] items-center gap-1 overflow-x-auto lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition-colors hover:text-foreground",
                  active === link.href
                    ? "bg-secondary font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-signal-foreground transition-all hover:brightness-110 sm:inline-flex"
          >
            Me contacter
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Menu mobile */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Ouvrir le menu"
                className="h-10 w-10 rounded-full border-border bg-transparent hover:bg-secondary lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-border bg-card"
            >
              <SheetTitle className="font-brand text-base font-bold">
                Marc NOUGBOAKIN
              </SheetTitle>
              <ul className="mt-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-xl px-4 py-3 text-[15px] transition-colors",
                        active === link.href
                          ? "bg-secondary font-medium text-foreground"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-semibold text-signal-foreground"
              >
                Me contacter
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
    <nav
      aria-label="Navigation mobile"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border/70 bg-background/90 px-3 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] shadow-[0_-8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {mobileLinks.map(({ label, href, icon: Icon, activeKey }) => {
          const selected = active === activeKey;
          return (
            <a
              key={href}
              href={href}
              aria-current={selected ? "location" : undefined}
              className={cn(
                "group flex min-w-[3.5rem] flex-col items-center gap-1 rounded-xl px-2 py-1 text-[10px] font-medium transition-colors",
                selected ? "text-signal" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className={cn(
                "grid h-8 w-10 place-items-center rounded-full transition-all",
                selected ? "bg-signal/10" : "group-hover:bg-secondary"
              )}>
                <Icon className={cn("h-[18px] w-[18px]", selected && "stroke-[2.5px]")} />
              </span>
              {label}
            </a>
          );
        })}
      </div>
    </nav>
    </>
  );
}

export { ThemeToggle };
