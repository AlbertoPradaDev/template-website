"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { site } from "@/lib/data/site";

/** Footer: link columns, an oversized wordmark, and a back-to-top control. */
export function SiteFooter() {
  const scope = useRef<HTMLElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  useScrollReveal(scope);
  const year = new Date().getFullYear();

  // Shelf `footer/big-type`: the oversized wordmark (rendered clipped via an
  // inline translateY) rises into view when the footer enters. Inline styles +
  // IntersectionObserver — robust, no GSAP and no compiled-CSS dependency.
  useEffect(() => {
    const el = scope.current;
    const w = word.current;
    if (!el || !w) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      w.style.transform = "translateY(0)";
      return;
    }
    w.style.transition = "transform 1s cubic-bezier(0.2, 0.7, 0.2, 1)";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          w.style.transform = "translateY(0)";
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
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
    <footer ref={scope} className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div data-reveal>
            <span className="font-display text-xl font-bold tracking-tight uppercase">
              {site.name}
            </span>
            <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
              {site.tagline} building bold identities, immersive sites, and films
              for companies that refuse to blend in.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-6 inline-flex items-center text-foreground"
            >
              <span className="relative font-medium">
                {site.email}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover:scale-x-100" />
              </span>
            </a>
          </div>

          <nav data-reveal aria-label="Footer">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
              Navigate
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {site.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    className="text-muted-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-premium)] hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav data-reveal aria-label="Social">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
              Social
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-premium)] hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-20 overflow-hidden">
          <span
            ref={word}
            style={{ transform: "translateY(110%)" }}
            className="block font-display text-[clamp(3.5rem,16vw,13rem)] leading-[0.8] font-semibold tracking-[-0.03em] text-foreground/10 uppercase [will-change:transform]"
          >
            {site.name}
          </span>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-muted-foreground">
            © {year} {site.name}. All rights reserved.
          </span>
          <button
            type="button"
            onClick={(e) => go(e, "#")}
            className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold tracking-[0.14em] text-foreground uppercase"
          >
            Back to top
            <span className="inline-flex size-8 items-center justify-center rounded-full border border-border transition-colors duration-[var(--duration-fast)] ease-[var(--ease-premium)] group-hover:bg-accent">
              <ArrowUp className="size-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
