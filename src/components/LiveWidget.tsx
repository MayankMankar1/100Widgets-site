"use client";

import { useEffect, useRef } from "react";

/**
 * A motion widget's real HTML/CSS, drawn at its design size (340 px per cell) and scaled to fit
 * whatever box it's in, keeping `inset` (a share of the box's short side) clear on every side.
 * Animation pauses while it's off screen. Interactive widgets keep their own controls (each has an
 * aria-label); the rest are hidden from screen readers, since a caption names them.
 */
export function LiveWidget({
  markup,
  width,
  height,
  interactive = false,
  inset = 0,
  className = "",
}: {
  markup: string;
  width: number;
  height: number;
  interactive?: boolean;
  inset?: number;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const b = box.current;
    const el = live.current;
    if (!b || !el) return;

    const fit = () => {
      const { width: w, height: h } = b.getBoundingClientRect();
      if (!w || !h) return;
      const pad = Math.min(w, h) * inset * 2;
      const s = Math.min((w - pad) / width, (h - pad) / height);
      el.style.setProperty("--s", String(Math.max(s, 0)));
      el.style.visibility = "visible";
    };
    const resize = new ResizeObserver(fit);
    resize.observe(b);
    fit();

    const seen = new IntersectionObserver(([e]) => el.classList.toggle("is-paused", !e.isIntersecting), {
      rootMargin: "120px",
    });
    seen.observe(b);

    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, [width, height, inset]);

  return (
    <div ref={box} className={`absolute inset-0 ${className}`}>
      <div
        ref={live}
        aria-hidden={interactive ? undefined : true}
        className="widget-live absolute top-1/2 left-1/2"
        style={{
          width,
          height,
          transform: "translate(-50%, -50%) scale(var(--s, 0))",
          visibility: "hidden",
        }}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </div>
  );
}
