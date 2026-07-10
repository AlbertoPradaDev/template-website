import type { HeroContent } from "@/types/content";

/**
 * Hero content. The `headline` array is rendered line-by-line for the staggered
 * mask reveal; mark a single line `accent: true` to spotlight it in the brand
 * face. Keep lines short so they don't wrap unpredictably on small screens.
 */
export const hero: HeroContent = {
  headline: [
    { text: "Everyday" },
    { text: "essentials,", accent: true },
    { text: "made to last." },
  ],
  description:
    "Vesper is a modern fashion house crafting considered, ready-to-wear clothing from responsibly sourced fabrics — designed to live in your wardrobe for years, not seasons.",
  primaryCta: { label: "Book an appointment", href: "#contact" },
  secondaryCta: { label: "View the collection", href: "#work" },
  stats: [
    { value: "12", label: "Years of tailoring" },
    { value: "90+", label: "Pieces each season" },
    { value: "40", label: "Stockists worldwide" },
  ],
  trustedByLabel: "As seen in",
  trustedBy: ["Vogue", "Elle", "GQ", "Harper's", "Dazed"],
};
