"use client";

import type { WidgetData } from "@/lib/catalog";
import { LiveWidget } from "./LiveWidget";

/**
 * One gallery card: the live widget on a dot-grid stage, title and category below. Every card
 * keeps 10 % of the stage clear around the widget, so wide and small ones render at one scale.
 */
export function WidgetCard({ widget, hidden = false }: { widget: WidgetData; hidden?: boolean }) {
  return (
    <li data-reveal data-id={widget.id} hidden={hidden} className={`group ${widget.size === "wide" ? "col-span-2" : ""}`}>
      <div className="widget-stage relative overflow-hidden rounded-card border border-line transition-[border-color] duration-300 ease-soft group-hover:border-accent/35">
        <LiveWidget
          markup={widget.markup}
          width={widget.width}
          height={widget.height}
          interactive={widget.interactive}
          inset={0.1}
          className="transition-[scale] duration-500 ease-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4 px-1 text-[13px]">
        <span className="truncate font-semibold text-fg">{widget.title}</span>
        {widget.interactive ? (
          <span className="shrink-0 text-accent">Tap it</span>
        ) : (
          // Small cards on phones are too narrow for both; the title wins.
          <span className={`truncate text-fg-3 ${widget.size === "small" ? "hidden sm:inline" : ""}`}>
            {widget.category}
          </span>
        )}
      </div>
    </li>
  );
}
