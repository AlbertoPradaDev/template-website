import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

// Neutral, professional pairing: Archivo (display/headings, variable weight) +
// Inter (body). Matches portafolio-v2 / alpramir's typographic language.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Vesper: Modern Ready-to-Wear & Tailoring",
    template: "%s | Vesper",
  },
  description:
    "Vesper is a modern fashion house crafting considered, ready-to-wear clothing and tailoring from responsibly sourced fabrics — made to last for years, not seasons.",
  openGraph: {
    type: "website",
    title: "Vesper: Modern Ready-to-Wear & Tailoring",
    description: "Considered clothing and tailoring, made from fabrics chosen to last.",
    siteName: "Vesper",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
};

// Applies the stored/system theme class before first paint to prevent a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t===null&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full antialiased", inter.variable, archivo.variable)}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SmoothScroll>{children}</SmoothScroll>
        <div className="fixed right-5 bottom-5 z-50">
          <ThemeToggle />
        </div>
      </body>
    </html>
  );
}
