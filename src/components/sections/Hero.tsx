"use client";

import { useRef } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DotGrid } from "@/components/ui/DotGrid";
import { gsap, useGSAP, EASE, DURATION } from "@/lib/gsap";
import { hero } from "@/lib/data/hero";

/**
 * Hero. Centered editorial composition (echoes alpramir's SpotlightHero):
 * big display headline, generous whitespace, pill CTAs, a centered scroll cue,
 * and a radial spotlight focus. Neutral stone palette, Archivo headline, blue
 * only as a quiet accent. The entrance is a per-word fly-in ported from the
 * Shelf `text/word-flyin` animation.
 *
 * Motion safety: useGSAP scopes + auto-reverts; entrance gated by
 * gsap.matchMedia('… no-preference') so reduced motion renders the final state.
 * Initial states set pre-paint (layout effect) → no flash. transform/opacity only.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current!;
        const words = gsap.utils.toArray<HTMLElement>(
          root.querySelectorAll("[data-word]"),
        );
        const reveals = gsap.utils.toArray<HTMLElement>(
          root.querySelectorAll("[data-reveal]"),
        );

        gsap.set(reveals, { autoAlpha: 0, y: 22 });
        gsap.set(words, { yPercent: 120 });

        const tl = gsap.timeline({ defaults: { ease: EASE.premium } });
        tl.to(
          words,
          { yPercent: 0, duration: DURATION.slow * 0.75, stagger: 0.05 },
          0.1,
        ).to(
          reveals,
          { autoAlpha: 1, y: 0, duration: DURATION.medium, stagger: 0.1 },
          0.55,
        );

        const cue = scope.current!.querySelector("[data-cue-line]");
        if (cue) {
          gsap.fromTo(
            cue,
            { scaleY: 0, transformOrigin: "top center" },
            { scaleY: 1, duration: 1.4, ease: "power1.inOut", repeat: -1, yoyo: true },
          );
        }
      });
    },
    { scope },
  );

  return (
    <section
      id="top"
      ref={scope}
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* Background dot field + spotlight vignette focusing the centre */}
      <DotGrid className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, transparent 0%, transparent 30%, var(--background) 76%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-6 lg:px-10">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.98] font-semibold tracking-[-0.02em]">
            {hero.headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.12em]">
                {line.text.split(" ").map((word, j) => (
                  <span
                    key={j}
                    data-word
                    className={cn(
                      "mr-[0.22em] inline-block",
                      line.accent && "text-brand",
                    )}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p
            data-reveal
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            {hero.description}
          </p>

          <div
            data-reveal
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
          <Button
            asChild
            size="lg"
            className="group h-12 px-8 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            <a href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowUpRight className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-premium)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Button>
          <a
            href={hero.secondaryCta.href}
            className="group inline-flex h-12 items-center gap-2 px-2 text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
          >
            <span className="relative">
              {hero.secondaryCta.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover:scale-x-100" />
            </span>
            <ArrowRight className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-premium)] group-hover:translate-x-1" />
          </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-reveal
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[0.66rem] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
          Scroll
        </span>
        <span className="block h-10 w-px overflow-hidden bg-border">
          <span data-cue-line className="block h-full w-full bg-brand" />
        </span>
      </div>
    </section>
  );
}
