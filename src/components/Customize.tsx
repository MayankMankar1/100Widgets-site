"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, motionOk, MOTION_OK, useGSAP } from "@/lib/gsap";
import { LiveWidget } from "./LiveWidget";
import { Eyebrow } from "./ui";

/*
 * Options. Size and background are what V2's Customize screen offers today (2×2 / 1×1 for a
 * square widget; dots or any wallpaper behind it). Color and font are a demo of the coming update,
 * marked "Soon": color is a hue shift of the widget, fonts are the widget set's own typefaces.
 */
const SIZES = [
  { id: "2x2", label: "2×2" },
  { id: "1x1", label: "1×1" },
] as const;

const BACKGROUNDS = [
  { id: "dots", label: "Dots" },
  { id: "scape_moonlit_dunes", label: "Moonlit dunes" },
  { id: "glass_02", label: "Blue glass" },
  { id: "glass_04", label: "Green glass" },
  { id: "clay_night_03", label: "Clay at night" },
  { id: "scape_cherry_lake", label: "Cherry lake" },
  { id: "clay_02", label: "Clay" },
] as const;

const COLORS = [
  { id: "mint", label: "Mint", deg: 0 },
  { id: "lime", label: "Lime", deg: -70 },
  { id: "sky", label: "Sky", deg: 60 },
  { id: "violet", label: "Violet", deg: 115 },
  { id: "amber", label: "Amber", deg: -115 },
] as const;

const FONTS = [
  { id: "grotesk", label: "Grotesk", family: "'Bricolage Grotesque'", weight: 800 },
  { id: "serif", label: "Serif", family: "'Instrument Serif'", weight: 400 },
  { id: "mono", label: "Mono", family: "'DM Mono'", weight: 500 },
  { id: "wide", label: "Wide", family: "Unbounded", weight: 700 },
] as const;

type SizeId = (typeof SIZES)[number]["id"];
type BgId = (typeof BACKGROUNDS)[number]["id"];
type ColorId = (typeof COLORS)[number]["id"];
type FontId = (typeof FONTS)[number]["id"];

type Demo = { phoneMarkup: string; stageMarkup: string; width: number; height: number; title: string; accent: string };

/**
 * "Make Every Detail Yours": one widget (Battery) shown on a home screen and on V2's Customize
 * stage, with the controls beside it. Every change animates in place; nothing is a video.
 */
export function Customize({ demo }: { demo: Demo }) {
  const root = useRef<HTMLElement>(null);
  const [size, setSize] = useState<SizeId>("2x2");
  const [bg, setBg] = useState<BgId>("scape_moonlit_dunes");
  const [color, setColor] = useState<ColorId>("mint");
  const [font, setFont] = useState<FontId>("grotesk");
  const copy = site.customize;

  const hue = COLORS.find((c) => c.id === color)!.deg;
  const look = { filter: `hue-rotate(${hue}deg)` };

  // A font can't cross-fade, so the numerals dip and come back as they change.
  const firstFont = useRef(true);
  useEffect(() => {
    if (firstFont.current) {
      firstFont.current = false;
      return;
    }
    if (!motionOk() || !root.current) return;
    const text = root.current.querySelectorAll('[data-font] .widget-live [style*="Bricolage"]');
    gsap.fromTo(text, { opacity: 0.15, y: 4 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" });
  }, [font]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-section-head] > *",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "[data-section-head]", start: "top 85%", once: true } },
        );
        gsap.fromTo(
          "[data-rise]",
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "[data-rise]", start: "top 88%", once: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="customize" className="customize relative mx-auto max-w-[1600px] scroll-mt-16 px-6 py-24 sm:px-10 lg:px-[5.5%] lg:py-36">
      <div data-section-head className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 className="mt-4 max-w-[14ch] text-[clamp(2.25rem,4.2vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.045em]">
            {copy.title}
          </h2>
        </div>
        <p className="max-w-[26rem] text-[17px] leading-[1.6] text-fg-2">{copy.lede}</p>
      </div>

      <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start xl:gap-14">
        {/* The widget on a home screen. Desktop only: on phones the stage below says it better. */}
        <div data-rise className="hidden lg:block">
          <Phone bg={bg} size={size} font={font} look={look} demo={demo} />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          {/* Close-up, as in the app's Customize screen. */}
          <div data-rise className="relative h-[300px] overflow-hidden rounded-hero border border-line bg-[#111113] sm:h-[320px]">
            <Backdrop selected={bg} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                data-font={font}
                className={`relative aspect-square transition-[height,filter] duration-500 ease-soft ${size === "2x2" ? "h-[62%]" : "h-[36%]"}`}
                style={look}
              >
                <LiveWidget markup={demo.stageMarkup} width={demo.width} height={demo.height} />
              </div>
            </div>
            <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-[12px] font-medium text-fg">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {copy.live}
            </span>
            <span className="absolute right-4 bottom-4 rounded-full bg-ink/70 px-3 py-1.5 text-[12px] font-semibold text-fg tabular-nums">
              {SIZES.find((s) => s.id === size)!.label}
            </span>
          </div>

          {/* Controls */}
          <div data-rise className="rounded-card border border-line bg-raised-1">
            <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <Row label={copy.size}>
                <div className="flex gap-2">
                  {SIZES.map((s) => (
                    <Chip key={s.id} on={s.id === size} onClick={() => setSize(s.id)}>
                      {s.label}
                    </Chip>
                  ))}
                </div>
              </Row>
              <Row label={copy.color} soon>
                <div className="flex gap-2.5" role="group" aria-label={copy.color}>
                  {COLORS.map((c) => {
                    const on = c.id === color;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        aria-pressed={on}
                        aria-label={c.label}
                        title={c.label}
                        onClick={() => setColor(c.id)}
                        className={`grid size-9 place-items-center rounded-full ring-2 transition-[box-shadow,transform] duration-200 ease-soft active:scale-90 ${on ? "ring-fg" : "ring-transparent hover:ring-white/25"}`}
                      >
                        <span className="size-6 rounded-full" style={{ background: demo.accent, filter: `hue-rotate(${c.deg}deg)` }} />
                      </button>
                    );
                  })}
                </div>
              </Row>
            </div>

            <div className="border-t border-line">
              <Row label={copy.background}>
                <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none]">
                  <div className="flex w-max gap-2.5 py-1" role="group" aria-label={copy.background}>
                    {BACKGROUNDS.map((b) => {
                      const on = b.id === bg;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          aria-pressed={on}
                          aria-label={b.label}
                          title={b.label}
                          onClick={() => setBg(b.id)}
                          className={`relative h-[92px] w-[52px] shrink-0 overflow-hidden rounded-[12px] ring-2 transition-[box-shadow,transform] duration-200 ease-soft active:scale-95 ${
                            on ? "ring-accent" : "ring-transparent hover:ring-white/25"
                          }`}
                        >
                          {b.id === "dots" ? (
                            <span className="dot-field absolute inset-0 grid place-items-center text-[11px] font-medium text-fg-2">Dots</span>
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={`/wallpapers/${b.id}.webp`} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Row>
            </div>

            <div className="border-t border-line">
              <Row label={copy.font} soon>
                <div className="grid grid-cols-4 gap-2.5" role="group" aria-label={copy.font}>
                  {FONTS.map((f) => {
                    const on = f.id === font;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setFont(f.id)}
                        className={`flex h-[72px] flex-col items-center justify-center gap-1 rounded-[14px] border transition-[background-color,border-color,transform] duration-200 ease-soft active:scale-95 ${
                          on ? "border-accent bg-raised-2" : "border-line bg-raised-2/50 hover:border-white/20"
                        }`}
                      >
                        <span className="text-[24px] leading-none" style={{ fontFamily: f.family, fontWeight: f.weight }}>
                          Aa
                        </span>
                        <span className="text-[11px] font-medium text-fg-2">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </Row>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, soon = false, children }: { label: string; soon?: boolean; children: React.ReactNode }) {
  return (
    <div className="min-w-0 p-5">
      <div className="mb-3.5 flex items-center gap-2">
        <span className="text-[13px] font-semibold text-fg-2">{label}</span>
        {soon && (
          <span
            title={site.customize.soonNote}
            className="rounded-full bg-white/[0.07] px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-fg-2 uppercase"
          >
            {site.customize.soon}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

/** V2's chip: selected ones take the accent. */
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold tabular-nums transition-[background-color,color,transform] duration-200 ease-soft active:scale-[0.97] ${
        on ? "bg-accent text-accent-ink" : "bg-raised-2 text-fg hover:bg-raised-3"
      }`}
    >
      {children}
    </button>
  );
}

/** Dots or a wallpaper, cross-fading when the choice changes. */
function Backdrop({ selected }: { selected: BgId }) {
  return (
    <>
      <div className={`dot-field absolute inset-0 transition-opacity duration-500 ${selected === "dots" ? "opacity-100" : "opacity-0"}`} />
      {BACKGROUNDS.filter((b) => b.id !== "dots").map((b) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={b.id}
          src={`/wallpapers/${b.id}.webp`}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${selected === b.id ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </>
  );
}

/** A plain phone: wallpaper, status bar, the widget in a 4-column home grid, quiet icons, a dock. */
function Phone({ bg, size, font, look, demo }: { bg: BgId; size: SizeId; font: FontId; look: React.CSSProperties; demo: Demo }) {
  const icon = (i: number) => <span key={i} className="aspect-square rounded-[30%] bg-white/[0.16] ring-1 ring-white/10 ring-inset" />;
  return (
    <div className="w-[300px] rounded-[52px] bg-raised-2 p-[10px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10 xl:w-[320px]">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[42px] bg-black">
        <Backdrop selected={bg} />

        <div className="absolute inset-x-0 top-0 flex h-11 items-center justify-between px-7 text-[12px] font-semibold text-white">
          <span className="tabular-nums">10:42</span>
          <span className="absolute top-3.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-3.5 rounded-[2px] bg-white/90" />
            <span className="h-2.5 w-5 rounded-[3px] ring-1 ring-white/80" />
          </span>
        </div>

        <div className="absolute inset-x-0 top-16 grid grid-cols-4 gap-[14px] px-[18px]">
          <div className="relative col-span-2 row-span-2 aspect-square">
            <div
              data-font={font}
              className={`absolute top-0 left-0 transition-[width,height,filter] duration-500 ease-soft ${size === "2x2" ? "size-full" : "size-[calc(50%-7px)]"}`}
              style={look}
            >
              <LiveWidget markup={demo.phoneMarkup} width={demo.width} height={demo.height} />
            </div>
          </div>
          {[0, 1, 2, 3, 4, 5, 6, 7].map(icon)}
        </div>

        <div className="absolute inset-x-[14px] bottom-6 grid grid-cols-4 gap-[14px] rounded-[30px] bg-black/25 p-3">
          {[0, 1, 2, 3].map(icon)}
        </div>
        <div className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/70" />
      </div>
    </div>
  );
}
