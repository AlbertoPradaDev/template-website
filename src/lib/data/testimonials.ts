import type { SectionIntro, Testimonial } from "@/types/content";

export const testimonialsIntro: SectionIntro = {
  eyebrow: "Social proof",
  title: "Teams keep coming back.",
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Vesper gave our brand a presence we genuinely didn't think was possible. The launch film alone moved the numbers.",
    author: "Maya Chen",
    role: "CMO, Northwind",
  },
  {
    quote:
      "The most decisive creative team we've worked with. Fast, opinionated, and the craft is undeniable.",
    author: "Daniel Ortiz",
    role: "Founder, Lumen",
  },
  {
    quote:
      "They treated our product like their own. Every detail considered, every deadline met.",
    author: "Priya Nair",
    role: "Head of Design, Arcadia",
  },
];

/** Wordmark-style client names for the marquee. */
export const logos: string[] = [
  "Northwind",
  "Lumen",
  "Arcadia",
  "Foundry",
  "Vela",
  "Monolith",
  "Atlas",
];
