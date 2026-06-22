"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor-reactive dot field — ported from the Shelf `backgrounds/dot-grid`
 * animation into this stack (not iframed). Neutral dots in the foreground
 * color brighten + tint toward the brand accent near the pointer.
 *
 * Safe by construction: ResizeObserver (never inits against a 0-size box),
 * IntersectionObserver pauses the rAF loop off-screen, MutationObserver
 * re-resolves colors on theme toggle, and reduced-motion paints once (static).
 */
export function DotGrid({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const GAP = 34;
    const RADIUS = 150; // px of pointer influence
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, active: false };

    // Resolve a CSS custom property to a concrete [r,g,b] via a probe element.
    const resolve = (cssVar: string): [number, number, number] => {
      const probe = document.createElement("span");
      probe.style.color = `var(${cssVar})`;
      probe.style.display = "none";
      document.body.appendChild(probe);
      const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g);
      probe.remove();
      if (!m) return [120, 120, 120];
      return [Number(m[0]), Number(m[1]), Number(m[2])];
    };

    let fg = resolve("--foreground");
    let brand = resolve("--brand");

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / GAP);
      const rows = Math.ceil(height / GAP);
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * GAP;
          const y = j * GAP;
          let t = 0;
          if (pointer.active) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            t = Math.max(0, 1 - d / RADIUS);
            t = t * t; // ease the falloff
          }
          const r = fg[0] + (brand[0] - fg[0]) * t;
          const g = fg[1] + (brand[1] - fg[1]) * t;
          const b = fg[2] + (brand[2] - fg[2]) * t;
          const alpha = 0.14 + t * 0.7;
          const size = 1 + t * 1.6;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let raf = 0;
    let running = false;
    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    io.observe(canvas);

    // Re-resolve colors when the theme class flips.
    const mo = new MutationObserver(() => {
      fg = resolve("--foreground");
      brand = resolve("--brand");
      draw();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerout", onLeave, { passive: true });
    }
    resize();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
