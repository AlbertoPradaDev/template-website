"use client";

import { useRef } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { DotGrid } from "@/components/ui/DotGrid";
import { cta } from "@/lib/data/cta";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Closing CTA — Shelf `scroll/scrub-reveal` ported. On md+ the section pins and
 * the heading's words light up (dim → full) as you scroll through it. Mobile /
 * reduced-motion show the heading at full opacity, no pin. Dot-field backdrop
 * echoes the hero.
 */
export function CTA() {
  const scope = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const words = gsap.utils.toArray<HTMLElement>(
            scope.current!.querySelectorAll("[data-cta-word]"),
          );
          gsap.set(words, { opacity: 0.15 });
          ScrollTrigger.create({
            trigger: pin.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              const reach = self.progress * 1.08 * words.length;
              words.forEach((w, i) =>
                gsap.set(w, { opacity: 0.15 + 0.85 * clamp(reach - i) }),
              );
            },
          });
        },
      );
    },
    { scope },
  );

  return (
    <section
      id="contact"
      ref={scope}
      className="relative border-t border-border"
    >
      <div ref={pin} className="relative motion-reduce:md:h-auto md:h-[220vh]">
        <div className="relative overflow-hidden motion-reduce:md:static motion-reduce:md:h-auto md:sticky md:top-0 md:flex md:h-svh md:items-center md:justify-center">
          <DotGrid className="pointer-events-none absolute inset-0 h-full w-full" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, transparent 0%, transparent 30%, var(--background) 78%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center md:py-0">
            <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.02em]">
              {cta.heading.split(" ").map((word, i) => (
                <span key={i} data-cta-word>
                  {word}{" "}
                </span>
              ))}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {cta.body}
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="group h-12 px-8 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                <a href={cta.primary.href}>
                  {cta.primary.label}
                  <ArrowUpRight className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-premium)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Button>
              <a
                href={cta.secondary.href}
                className="group inline-flex h-12 items-center gap-2 px-2 text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
              >
                <span className="relative">
                  {cta.secondary.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover:scale-x-100" />
                </span>
                <ArrowRight className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-premium)] group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
