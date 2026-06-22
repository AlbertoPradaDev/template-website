"use client";

import { useEffect, useState } from "react";
import { motion, useAnimate } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data/site";

/**
 * Header ported from portafolio-v2: a fixed blurred bar with an uppercase
 * wordmark + circular animated hamburger that opens a full-screen overlay of
 * oversized row-links (hover slides right, reveals an arrow + growing fill).
 * Re-themed to the template's neutral tokens; links come from lib/data/site.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [topLine, animateTop] = useAnimate();
  const [bottomLine, animateBottom] = useAnimate();
  const [overlay, animateOverlay] = useAnimate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hamburger → ✕ + overlay height, mirroring portafolio-v2's choreography.
  useEffect(() => {
    if (open) {
      animateTop([
        [topLine.current, { translateY: 4 }],
        [topLine.current, { rotate: 45 }],
      ]);
      animateBottom([
        [bottomLine.current, { translateY: -4 }],
        [bottomLine.current, { rotate: -45 }],
      ]);
      animateOverlay(overlay.current, { height: "100%" }, { duration: 0.6 });
    } else {
      animateTop([
        [topLine.current, { rotate: 0 }],
        [topLine.current, { translateY: 0 }],
      ]);
      animateBottom([
        [bottomLine.current, { rotate: 0 }],
        [bottomLine.current, { translateY: 0 }],
      ]);
      animateOverlay(overlay.current, { height: 0 }, { duration: 0.5 });
    }
  }, [open, animateTop, animateBottom, animateOverlay, topLine, bottomLine, overlay]);

  // Lock scroll (via Lenis if present) + Esc to close while the overlay is open.
  useEffect(() => {
    if (!open) return;
    // Lenis.stop() locks scroll via its .lenis-stopped class (no body mutation).
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    // The overlay stops Lenis; restart it now so the scroll below runs smoothly
    // instead of against a stopped page (the effect cleanup races this click).
    window.__lenis?.start();
    const target = href === "#" ? 0 : document.querySelector(href);
    if (target === null) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target as HTMLElement | number, { offset: -80 });
    } else if (typeof target !== "number") {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header>
      {/* Full-screen overlay nav */}
      <div
        ref={overlay}
        className="fixed inset-x-0 top-0 z-40 h-0 overflow-hidden bg-background"
      >
        <nav className="mt-24 flex flex-col" aria-label="Main navigation">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              className="group/item relative isolate border-t border-border py-7 last:border-b"
            >
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
                <span className="font-display text-4xl font-medium tracking-tight transition-all duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover/item:pl-4 md:text-6xl">
                  {link.label}
                </span>
                <ArrowUpRight className="size-7 -translate-x-2 opacity-0 transition-all duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover/item:translate-x-0 group-hover/item:opacity-100" />
              </div>
              <div className="absolute bottom-0 -z-10 h-0 w-full bg-accent transition-all duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover/item:h-full" />
            </a>
          ))}
        </nav>

        <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-6 lg:px-10">
          {site.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {/* Top bar */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-[var(--duration-medium)] ease-[var(--ease-premium)]",
          scrolled && !open ? "bg-background/70 backdrop-blur-xl" : "",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <a
            href="#"
            onClick={(e) => go(e, "#")}
            className="font-display text-xl font-bold tracking-tight text-foreground uppercase"
          >
            {site.name}
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-premium)] hover:bg-accent"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <motion.rect
                  ref={topLine}
                  x="3" y="7" width="18" height="2" rx="1"
                  fill="currentColor"
                  style={{ transformOrigin: "12px 8px" }}
                />
                <motion.rect
                  ref={bottomLine}
                  x="3" y="15" width="18" height="2" rx="1"
                  fill="currentColor"
                  style={{ transformOrigin: "12px 16px" }}
                />
              </svg>
            </button>

            <Button
              asChild
              size="lg"
              className="hidden h-11 px-6 text-xs font-semibold tracking-[0.16em] uppercase sm:inline-flex"
            >
              <a href={site.cta.href} onClick={(e) => go(e, site.cta.href)}>
                {site.cta.label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
