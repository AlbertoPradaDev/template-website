import type { Project, SectionIntro } from "@/types/content";

export const workIntro: SectionIntro = {
  title: "This season.",
  intro:
    "A short cut of what we've released lately: seasonless staples, sharp tailoring, and limited runs.",
};

// Thumbnails are pulled from Unsplash (see next.config remotePatterns). To swap
// to your own, drop images in /public/images and point each `image` there.
export const projects: Project[] = [
  {
    title: "Nocturne",
    category: "Autumn / Winter · 2024",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Meridian",
    category: "Tailoring · 2024",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Linen Series",
    category: "Summer Capsule · 2023",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "The Everyday Edit",
    category: "Ready-to-Wear · 2023",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  },
];
