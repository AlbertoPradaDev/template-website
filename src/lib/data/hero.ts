import type { HeroContent } from "@/types/content";

/**
 * Hero content. The `headline` array is rendered line-by-line for the staggered
 * mask reveal; mark a single line `accent: true` to spotlight it in the brand
 * face. Keep lines short so they don't wrap unpredictably on small screens.
 */
export const hero: HeroContent = {
  headline: [
    { text: "We craft" },
    { text: "cinematic", accent: true },
    { text: "brand experiences." },
  ],
  description:
    "Vesper is a design & motion studio building bold identities, immersive websites, and films for companies that refuse to blend in.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "View our work", href: "#work" },
  stats: [
    { value: "10+", label: "Years in the craft" },
    { value: "120", label: "Projects shipped" },
    { value: "27", label: "Industry awards" },
  ],
  trustedByLabel: "Trusted by teams at",
  trustedBy: ["Northwind", "Lumen", "Arcadia", "Foundry", "Vela"],
};
