import type { SiteConfig } from "@/types/content";

/**
 * Site-wide content. Swap these values to rebrand the template for a new
 * client. Pair with the brand color tokens in `app/globals.css` (--brand).
 */
export const site: SiteConfig = {
  name: "Vesper",
  tagline: "Creative studio",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Studio", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Start a project", href: "#contact" },
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  email: "hello@vesper.studio",
};
