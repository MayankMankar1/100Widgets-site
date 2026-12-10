/**
 * Puts a motion widget's live HTML/CSS on black, with the same rule V2 uses for its images
 * (`tools/v2/make_black_svgs.py`, the owner's call of 9 Dec):
 *
 * - the widget's own background becomes #000000;
 * - anything drawn in the old background colour (cut-outs) becomes #000000 too;
 * - on widgets designed for a light background (luminance > 0.25), dark ink (luminance < 0.35)
 *   turns light, keeping its hue (near-greys become #EDEDEA); faint black shadows stay black.
 *
 * Only hex colours change. The few rgba() colours in the set are glows and faint shadows, which
 * read fine on black as they are.
 */

type RGB = [number, number, number];

/** The root element's background (a colour or a gradient). */
const ROOT_BG = /(border-radius: 72px; background: )([^;"]+)/;
/** A hex colour, not a `url(#id)` reference (ids here look like `a07-g1`). */
const HEX = /(?<!url\()#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})(?![\w-])/g;
const OPACITY = /(?:fill-opacity|stroke-opacity|opacity)(?:="|:\s*)([\d.]+)/;

function rgb(h: string): RGB {
  let s = h.replace("#", "");
  if (s.length === 3) s = [...s].map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255) as RGB;
}

function hex(c: RGB): string {
  return "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}

const lum = ([r, g, b]: RGB) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const dist = (a: RGB, b: RGB) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
const mod1 = (x: number) => ((x % 1) + 1) % 1;

/** Python's colorsys.rgb_to_hls, so results match the app's images exactly. */
function rgbToHls([r, g, b]: RGB): RGB {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, l, 0];
  const range = max - min;
  const s = l <= 0.5 ? range / (max + min) : range / (2 - max - min);
  const rc = (max - r) / range;
  const gc = (max - g) / range;
  const bc = (max - b) / range;
  const h = r === max ? bc - gc : g === max ? 2 + rc - bc : 4 + gc - rc;
  return [mod1(h / 6), l, s];
}

function hlsToRgb([h, l, s]: RGB): RGB {
  if (s === 0) return [l, l, l];
  const m2 = l <= 0.5 ? l * (1 + s) : l + s - l * s;
  const m1 = 2 * l - m2;
  const v = (hue: number) => {
    const x = mod1(hue);
    if (x < 1 / 6) return m1 + (m2 - m1) * x * 6;
    if (x < 0.5) return m2;
    if (x < 2 / 3) return m1 + (m2 - m1) * (2 / 3 - x) * 6;
    return m1;
  };
  return [v(h + 1 / 3), v(h), v(h - 1 / 3)];
}

export function onBlack(markup: string, css: string): { markup: string; css: string } {
  const root = ROOT_BG.exec(markup);
  if (!root) return { markup, css };
  const bg = (root[2].match(HEX) ?? []).map(rgb);
  const lightBg = bg.length > 0 && Math.max(...bg.map(lum)) > 0.25;

  const remap = (h: string, faint: boolean): string => {
    const c = rgb(h);
    if (bg.some((b) => dist(c, b) < 0.06)) return "#000000";
    if (lightBg && lum(c) < 0.35) {
      if (faint && lum(c) < 0.05) return "#000000";
      const [hue, l, sat] = rgbToHls(c);
      return sat < 0.18 ? "#EDEDEA" : hex(hlsToRgb([hue, Math.max(0.74, 1 - l), Math.min(sat, 0.85)]));
    }
    return h;
  };

  const tags = markup.replace(/<[^>]+>/g, (tag) => {
    const op = OPACITY.exec(tag);
    const faint = op !== null && parseFloat(op[1]) < 0.35;
    return tag.replace(HEX, (h) => remap(h, faint));
  });

  return {
    // The background last, so the remap above can't touch the new black.
    markup: tags.replace(ROOT_BG, "$1#000000"),
    css: css.replace(HEX, (h) => remap(h, false)),
  };
}
