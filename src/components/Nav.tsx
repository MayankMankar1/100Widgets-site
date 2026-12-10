"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { PlayButton, Wordmark } from "./ui";

/**
 * Top bar. Transparent over the hero; once the page scrolls it gets the page colour and a hairline,
 * solid rather than blurred (no glass in the UI, as in the app).
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-line bg-ink/95" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-[5.5%]">
        <a href="#top" aria-label={`${site.name}, back to top`} className="text-[22px]">
          <Wordmark />
        </a>
        <ul className="hidden items-center gap-9 text-[14px] font-medium text-fg-2 md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors duration-200 hover:text-fg">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <PlayButton playUrl={site.playUrl} size="sm" label="Get the app" />
      </nav>
    </header>
  );
}
