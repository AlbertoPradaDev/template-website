"use client";

import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  logos,
  testimonials,
  testimonialsIntro,
} from "@/lib/data/testimonials";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Testimonials — Shelf `sections/pinned-act` ported faithfully (plain scroll
 * listener + CSS, no GSAP). Desktop (md+, motion) pins the section and shows one
 * quote at a time, cross-fading on scroll with a progress bar. Mobile /
 * reduced-motion show a clean 3-card grid. The CSS lives in globals.css
 * ([data-act] / .is-active). The first quote is active by default (works before
 * JS / without scroll).
 */
export function Testimonials() {
  const scope = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  useScrollReveal(scope);

  useEffect(() => {
    const pinEl = pin.current;
    if (!pinEl) return;
    const acts = Array.from(pinEl.querySelectorAll<HTMLElement>("[data-act]"));
    const bar = pinEl.querySelector<HTMLElement>("[data-progress]");
    if (!acts.length) return;

    // Inline styles only — no dependency on freshly-compiled CSS classes.
    acts.forEach((a) => (a.style.transition = "opacity 0.5s ease"));

    const update = () => {
      const total = pinEl.offsetHeight - window.innerHeight;
      const p =
        total > 0 ? clamp(-pinEl.getBoundingClientRect().top / total) : 0;
      if (bar) bar.style.transform = `scaleX(${p})`;
      const idx = Math.min(acts.length - 1, Math.floor(p * acts.length));
      acts.forEach((a, i) => (a.style.opacity = i === idx ? "1" : "0"));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Also follow Lenis' own scroll event in case it isn't emitting native ones.
    window.__lenis?.on("scroll", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.__lenis?.off("scroll", update);
    };
  }, []);

  return (
    <section
      id="testimonials"
      ref={scope}
      className="border-y border-border bg-card/30"
    >
      <div className="mx-auto max-w-7xl px-6 pt-24 sm:pt-28 md:pt-32 lg:px-10">
        <SectionHeading {...testimonialsIntro} />
      </div>

      {/* Static (mobile + reduced-motion): clean card grid */}
      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-6 px-6 motion-safe:md:hidden sm:grid-cols-3 lg:px-10">
        {testimonials.map((t) => (
          <figure
            key={t.author}
            data-reveal
            className="flex flex-col justify-between gap-8 border border-border bg-background p-8"
          >
            <blockquote className="text-lg leading-relaxed">
              <span aria-hidden className="text-brand">
                &ldquo;
              </span>
              {t.quote}
            </blockquote>
            <figcaption>
              <span className="font-display font-semibold tracking-tight">
                {t.author}
              </span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                {t.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Animated (md+, motion): pinned cross-fade */}
      <div
        ref={pin}
        className="relative mt-4 hidden motion-safe:md:block md:h-[300vh]"
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          {testimonials.map((t, i) => (
            <figure
              key={t.author}
              data-act
              style={{ opacity: i === 0 ? 1 : 0 }}
              className="absolute inset-0 grid place-content-center px-6 text-center"
            >
              <div className="mx-auto max-w-3xl">
                <blockquote className="font-display text-3xl leading-[1.2] font-medium tracking-tight md:text-[2.75rem]">
                  <span aria-hidden className="text-brand">
                    &ldquo;
                  </span>
                  {t.quote}
                  <span aria-hidden className="text-brand">
                    &rdquo;
                  </span>
                </blockquote>
                <figcaption className="mt-8">
                  <span className="font-display text-lg font-semibold tracking-tight">
                    {t.author}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {t.role}
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}

          <div className="absolute inset-x-[8vw] bottom-[12vh] h-px bg-border">
            <div
              data-progress
              className="h-full w-full origin-left scale-x-0 bg-foreground"
            />
          </div>
        </div>
      </div>

      {/* Logo marquee */}
      <div className="overflow-hidden border-t border-border py-10 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...logos, ...logos].map((logo, i) => (
            <span
              key={i}
              className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap text-foreground/35"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
