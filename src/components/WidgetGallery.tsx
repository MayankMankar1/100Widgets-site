"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { WidgetData } from "@/lib/catalog";
import { Flip, gsap, motionOk, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "./ui";
import { WidgetCard } from "./WidgetCard";

const ALL = "All";
/** Shown before "Show all": two of the gallery's rhythm groups (wide + four small), three full rows. */
const FIRST_LOOK = 10;

/**
 * The widget showcase: every widget from the catalogue, filtered by category or search. Filtering
 * moves cards to their new places (GSAP Flip) instead of redrawing the grid. Data-driven: a new
 * widget in widgets.json appears here with no code change.
 */
export function WidgetGallery({ widgets, categories }: { widgets: WidgetData[]; categories: string[] }) {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const pending = useRef<Flip.FlipState | null>(null);
  const reveals = useRef<ScrollTrigger[]>([]);
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const counts = useMemo(() => {
    const c = new Map<string, number>([[ALL, widgets.length]]);
    for (const w of widgets) c.set(w.category, (c.get(w.category) ?? 0) + 1);
    return c;
  }, [widgets]);

  const q = query.trim().toLowerCase();
  const filtering = category !== ALL || q !== "";
  const matches = useMemo(
    () =>
      widgets.filter(
        (w) =>
          (category === ALL || w.category === category) &&
          (!q || w.title.toLowerCase().includes(q) || w.category.toLowerCase().includes(q)),
      ),
    [widgets, category, q],
  );
  const shown = new Set((filtering || expanded ? matches : matches.slice(0, FIRST_LOOK)).map((w) => w.id));
  const shownKey = [...shown].join(",");

  /**
   * Records where every card is on screen (mid-move, if a filter is still animating), finishes any
   * running move so no card is left half-positioned, then applies the change; the layout effect
   * animates from the recorded places. Fast typing in search chains smoothly this way.
   */
  const change = (apply: () => void) => {
    if (grid.current && motionOk()) {
      const cards = gsap.utils.toArray<HTMLElement>(grid.current.children);
      pending.current = Flip.getState(cards);
      Flip.killFlipsOf(cards, true);
    }
    apply();
  };

  useLayoutEffect(() => {
    const state = pending.current;
    pending.current = null;
    if (!state || !grid.current) return;
    const cards = gsap.utils.toArray<HTMLElement>(grid.current.children);
    // Once the visitor filters, the scroll-in reveal is done with: every card is simply there.
    reveals.current.forEach((t) => t.kill());
    reveals.current = [];
    gsap.set(cards, { autoAlpha: 1, y: 0 });
    Flip.from(state, {
      targets: cards,
      duration: 0.55,
      ease: "expo.out",
      absolute: true,
      // Cards that leave are display:none at once (no fade); the ones that stay slide into place.
      onEnter: (els) =>
        gsap.fromTo(els, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out", stagger: 0.015 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [shownKey]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-section-head] > *",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: "[data-section-head]", start: "top 85%", once: true },
          },
        );
        reveals.current = ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(batch, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.06 }),
        });
      });
    },
    { scope: root },
  );

  const chips = [ALL, ...categories];

  return (
    <section ref={root} id="widgets" className="relative mx-auto max-w-[1600px] scroll-mt-16 px-6 py-24 sm:px-10 lg:px-[5.5%] lg:py-36">
      <div data-section-head className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{widgets.length} widgets</Eyebrow>
          <h2 className="mt-4 max-w-[13ch] text-[clamp(2.25rem,4.2vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.045em]">
            Widgets with character.
          </h2>
        </div>
        <p className="max-w-[24rem] text-[17px] leading-[1.6] text-fg-2">
          Clocks, health, music, sky and small tools. Each one drawn with care, and more arrive with every
          update.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-col-reverse gap-4 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0">
          <div className="flex w-max gap-2" role="group" aria-label="Filter by category">
            {chips.map((c) => {
              const on = c === category;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => change(() => setCategory(c))}
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap transition-[background-color,color,transform] duration-200 ease-soft active:scale-[0.97] ${
                    on ? "bg-accent text-accent-ink" : "bg-raised-2 text-fg hover:bg-raised-3"
                  }`}
                >
                  {c}
                  <span className={`text-[12px] font-medium tabular-nums ${on ? "text-accent-ink/60" : "text-fg-3"}`}>
                    {counts.get(c)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="relative block lg:w-72">
          <span className="sr-only">Search widgets</span>
          <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="7" cy="7" r="4.5" />
            <path d="m10.5 10.5 3 3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => change(() => setQuery(e.target.value))}
            placeholder={`Search ${widgets.length} widgets`}
            className="h-11 w-full rounded-full border border-line bg-raised-1 pr-4 pl-11 text-[14px] text-fg placeholder:text-fg-3 transition-[border-color] duration-200 outline-none focus:border-accent/60"
          />
        </label>
      </div>

      {/* Grid */}
      <div className="widget-grid mt-8">
        <ul ref={grid}>
          {widgets.map((w) => (
            <WidgetCard key={w.id} widget={w} hidden={!shown.has(w.id)} />
          ))}
        </ul>
      </div>

      {matches.length === 0 && (
        <div className="mt-4 rounded-card border border-line bg-raised-1 px-6 py-16 text-center">
          <p className="text-[17px] font-semibold">No widgets match “{query.trim()}”.</p>
          <button
            type="button"
            onClick={() => change(() => { setQuery(""); setCategory(ALL); })}
            className="mt-4 text-[14px] font-semibold text-accent hover:underline"
          >
            Show all widgets
          </button>
        </div>
      )}

      {!filtering && !expanded && matches.length > FIRST_LOOK && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => change(() => setExpanded(true))}
            className="inline-flex h-12 items-center gap-2.5 rounded-full border border-line-strong px-6 text-[15px] font-semibold transition-[background-color,border-color,transform] duration-200 ease-soft hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.97]"
          >
            Show all {widgets.length} widgets
          </button>
        </div>
      )}
    </section>
  );
}
