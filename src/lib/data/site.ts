import type { SiteConfig } from "@/types/content";

/**
 * Site-wide content. Swap these values to rebrand the template for a new
 * client. Pair with the brand color tokens in `app/globals.css` (--brand).
 */
export const site: SiteConfig = {
  name: "Vesper",
  tagline: "Fashion house",
  nav: [
    { label: "Collections", href: "#work" },
    { label: "The Atelier", href: "#services" },
    { label: "Press", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Book an appointment", href: "#contact" },
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
  email: "atelier@vesper.com",
};
