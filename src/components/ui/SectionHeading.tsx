import { cn } from "@/lib/utils";
import type { SectionIntro } from "@/types/content";

/**
 * Section heading: a display title and an optional intro. Parts are marked
 * `data-reveal` so the parent section's useScrollReveal animates them in.
 * Presentational only (no client code).
 */
export function SectionHeading({
  title,
  intro,
  align = "left",
  className,
}: SectionIntro & { align?: "left" | "center"; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <h2
        data-reveal
        className="max-w-[20ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.02em]"
      >
        {title}
      </h2>

      {intro && (
        <p
          data-reveal
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
