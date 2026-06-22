"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Light/dark toggle. Deliberately stateless: it just flips the `dark` class on
 * <html> and persists it. The icon swap is pure CSS via the `dark:` variant, so
 * there is no React state, no effect, and no hydration mismatch — which means
 * the button can never be left non-interactive. The pre-paint script in
 * layout.tsx restores the saved/system choice on load (no flash).
 */
export function ThemeToggle() {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light / dark theme"
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-secondary text-foreground shadow-sm transition-colors duration-[var(--duration-fast)] ease-[var(--ease-premium)] hover:bg-accent"
    >
      <Moon className="size-[1.15rem] dark:hidden" />
      <Sun className="hidden size-[1.15rem] dark:block" />
    </button>
  );
}
