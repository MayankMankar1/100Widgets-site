import fs from "node:fs";
import path from "node:path";
import { onBlack } from "./onBlack";

/**
 * Reads the real catalogue at build time: the motion widgets the app ships (their HTML/CSS spec runs
 * natively on the web, so the site shows them live) and its wallpapers. `data/app.json` says which
 * ones those are; designs that aren't in the app yet stay off the site. All of it is kept in step
 * with the Android repo by `scripts/sync-from-app.mjs`. Server-only; nothing here ships to the
 * browser.
 */

const MOTION = path.join(process.cwd(), "data", "motion-widgets");
const APP = path.join(process.cwd(), "data", "app.json");

export type WidgetSize = "small" | "wide";

export type LiveWidget = {
  id: string;
  title: string;
  category: string;
  size: WidgetSize;
  width: number;
  height: number;
  /** Has a tap state (a checkbox or button with its own aria-label). */
  interactive: boolean;
  /** The widget's own HTML, on black as V2 shows every widget. */
  markup: string;
  /** Its keyframes and animated classes. Names are prefixed per widget, so they can't clash. */
  css: string;
};

/** What the browser gets per widget: everything but the CSS, which the page inlines once. */
export type WidgetData = Omit<LiveWidget, "css">;

type ManifestEntry = {
  id: string;
  title: string;
  category: string;
  size: WidgetSize;
  width_px: number;
  height_px: number;
  interactive: boolean;
  files: { markup: string; css: string };
};

/** What the app ships: widget numbers ("42") and wallpaper ids ("glass_04"). */
type AppCatalog = { widgets: string[]; wallpapers: string[] };

function shipped(): AppCatalog {
  return JSON.parse(fs.readFileSync(APP, "utf8"));
}

let manifest: ManifestEntry[] | null = null;

function entries(): ManifestEntry[] {
  if (!manifest) {
    const { widgets } = shipped();
    const designs: ManifestEntry[] = JSON.parse(fs.readFileSync(path.join(MOTION, "widgets.json"), "utf8"));
    manifest = designs.filter((e) => widgets.includes(e.id.split("-")[0]));
    if (manifest.length !== widgets.length) throw new Error(`The app ships ${widgets.length} widgets but ${manifest.length} have a design here`);
  }
  return manifest;
}

export function widgetCount(): number {
  return entries().length;
}

export function wallpaperCount(): number {
  return shipped().wallpapers.length;
}

/** Categories in the manifest's order. */
export function categories(): string[] {
  return [...new Set(entries().map((e) => e.category))];
}

function load(e: ManifestEntry): LiveWidget {
  const black = onBlack(
    fs.readFileSync(path.join(MOTION, e.files.markup), "utf8"),
    fs.readFileSync(path.join(MOTION, e.files.css), "utf8"),
  );
  return {
    id: e.id,
    title: e.title,
    category: e.category,
    size: e.size,
    width: e.width_px,
    height: e.height_px,
    interactive: e.interactive,
    ...black,
  };
}

export function widget(id: string): LiveWidget {
  const e = entries().find((w) => w.id === id);
  if (!e) throw new Error(`Unknown widget: ${id}`);
  return load(e);
}

/**
 * Gives another copy of a widget on the same page its own ids, so `url(#…)`, `href` and `for`
 * references never point into a copy that's hidden (hidden SVG defs don't render).
 */
export function prefixIds(markup: string, prefix: string): string {
  return markup
    .replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`)
    .replace(/url\(#/g, `url(#${prefix}`)
    .replace(/\b((?:xlink:)?href)="#([^"]+)"/g, `$1="#${prefix}$2"`)
    .replace(/\bfor="([^"]+)"/g, `for="${prefix}$1"`);
}

/**
 * Every widget in gallery order, the same rhythm as the V2 app's home: one wide widget, then four
 * small ones taken from each category in turn.
 */
export function allWidgets(): LiveWidget[] {
  const all = entries();
  const wide = all.filter((e) => e.size === "wide");
  const queues = categories().map((c) => all.filter((e) => e.category === c && e.size === "small"));
  const ordered: ManifestEntry[] = [];
  let turn = 0;
  const nextSmall = () => {
    for (let i = 0; i < queues.length; i++) {
      const q = queues[(turn + i) % queues.length];
      if (q.length) {
        turn = (turn + i + 1) % queues.length;
        return q.shift()!;
      }
    }
    return undefined;
  };
  while (wide.length || queues.some((q) => q.length)) {
    const w = wide.shift();
    if (w) ordered.push(w);
    for (let i = 0; i < 4; i++) {
      const s = nextSmall();
      if (s) ordered.push(s);
    }
  }
  return ordered.map(load);
}
