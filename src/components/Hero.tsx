"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { ArrowRight, Button, PlayButton } from "./ui";

/**
 * The opening screen: the headline on the left, the artwork on the right (stacked on phones).
 * Motion: the art settles in, the headline rises line by line, the rest fades up; then the art
 * floats gently and drifts a little slower than the page on scroll. Nothing is pinned.
 */
export function Hero({ widgets, wallpapers }: { widgets: number; wallpapers: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(
            "[data-hero-art]",
            { autoAlpha: 0, scale: 1.05, xPercent: 2 },
            { autoAlpha: 1, scale: 1, xPercent: 0, duration: 2 },
            0,
          )
          // y: 0 clears the CSS pre-paint offset, which GSAP would otherwise read as a pixel y.
          .fromTo("[data-hero-line]", { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.09 }, 0.15)
          .fromTo(
            "[data-hero-fade]",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 },
            0.5,
          );

        gsap.to("[data-hero-float]", {
          y: -12,
          duration: 5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-parallax]", { yPercent: 10, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-copy]", { y: -50, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: root },
  );

  const { hero } = site;

  return (
    <section ref={root} id="top" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1600px] pb-16 lg:flex lg:min-h-[max(100svh,760px)] lg:items-center lg:pb-0">
        {/* Copy */}
        <div data-hero-copy className="relative z-10 px-6 pt-32 sm:px-10 lg:w-1/2 lg:pt-0 lg:pr-0 lg:pl-[5.5%]">
          <p
            data-hero-fade
            className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[13px] font-medium text-fg-2"
          >
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1
            aria-label={hero.title.join(" ")}
            className="mt-7 text-[clamp(2.6rem,4.9vw,5.25rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">
            {hero.title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className={`block ${i === 1 ? "text-fg-2" : ""}`}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-7 max-w-[30rem] text-[17px] leading-[1.6] text-fg-2 sm:text-[18px]">
            {hero.lede(widgets, wallpapers)}
          </p>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-3">
            <PlayButton playUrl={site.playUrl} />
            <Button href="#widgets" variant="ghost" className="group">
              {hero.secondary}
              <ArrowRight className="size-4 transition-transform duration-200 ease-soft group-hover:translate-x-0.5" />
            </Button>
          </div>

          <ul data-hero-fade className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-fg-3">
            {hero.promises.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <svg viewBox="0 0 12 12" className="size-3 text-accent" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.2 5 8.6l4.5-5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Artwork: full composition on desktop, a crop around the phone on small screens. */}
        <div className="pointer-events-none mt-12 px-2 lg:absolute lg:inset-0 lg:mt-0 lg:flex lg:items-center lg:px-0">
          <div
            data-hero-art
            className="hero-art relative mx-auto aspect-[1080/970] w-full max-w-[640px] lg:mx-0 lg:ml-[11.8%] lg:aspect-[16/9] lg:w-[96%] lg:max-w-none lg:shrink-0"
          >
            <div data-hero-parallax className="absolute inset-0">
              <div data-hero-float className="absolute inset-0">
                <picture>
                  <source
                    media="(min-width: 1024px)"
                    srcSet="/hero/hero-1280.webp 1280w, /hero/hero-2000.webp 2000w"
                    sizes="96vw"
                  />
                  <img
                    src="/hero/hero-phone-900.webp"
                    alt="A phone with a customised home screen: a large clock, calendar, battery ring and quote widgets, more widgets floating around it."
                    width={900}
                    height={808}
                    fetchPriority="high"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
