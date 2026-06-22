import type { Project, SectionIntro } from "@/types/content";

export const workIntro: SectionIntro = {
  eyebrow: "Selected work",
  title: "Recent projects.",
  intro:
    "A short cut of what we've shipped lately — identity, film, and product for brands across categories.",
};

// To use real thumbnails: drop images in /public/images and set each entry's
// `image` (e.g. image: "/images/northwind.jpg"). Without it, a numbered
// placeholder is shown.
export const projects: Project[] = [
  { title: "Northwind", category: "Brand Identity · 2024" },
  { title: "Lumen", category: "Launch Film · 2024" },
  { title: "Arcadia", category: "Web & Commerce · 2023" },
  { title: "Vela", category: "Art Direction · 2023" },
];
