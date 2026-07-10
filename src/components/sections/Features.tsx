"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesIntro } from "@/lib/data/services";

/** Services grid. Square bordered cards with a hover accent + arrow. */
export function Features() {
  const scope = useRef<HTMLElement>(null);
  useScrollReveal(scope);

  return (
    <section
      id="services"
      ref={scope}
      className="border-y border-border bg-card py-24 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading {...servicesIntro} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              data-reveal
              className="group flex flex-col border border-border bg-background p-8 transition-colors duration-[var(--duration-medium)] ease-[var(--ease-premium)] hover:border-foreground/30 md:p-10"
            >
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ArrowUpRight className="mt-8 size-5 text-muted-foreground transition-all duration-[var(--duration-medium)] ease-[var(--ease-premium)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
