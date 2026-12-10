/**
 * What the site says and where it links, in one place, so copy and links change without touching
 * components. Counts (widgets, wallpapers) are not here: they're read from the real catalogue at
 * build time (`lib/catalog.ts`), so the site never claims more than the app has.
 */
export const site = {
  name: "100Widgets",
  /** Set NEXT_PUBLIC_SITE_URL once the domain is bought. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Empty until the Play listing is live: the button then shows "Soon" and isn't a link. */
  playUrl: "",
  description:
    "Widgets and wallpapers for Android that belong together. Free, no ads, no account.",
  hero: {
    eyebrow: "For Android",
    title: ["Your Home Screen.", "Your Rules."],
    lede: (widgets: number, wallpapers: number) =>
      `Discover ${widgets} beautifully crafted widgets and ${wallpapers} wallpapers. Customize every detail and make your phone unmistakably yours.`,
    secondary: "Explore widgets",
    promises: ["Free", "No ads", "No account", "Works offline"],
  },
  customize: {
    eyebrow: "Customize",
    title: "Make Every Detail Yours.",
    lede: "Pick a size and preview it on any wallpaper before it goes on your home screen. Colors and fonts are on the way: try them here first.",
    live: "Live preview",
    soon: "Soon",
    soonNote: "Coming in an update",
    size: "Size",
    background: "Background",
    color: "Color",
    font: "Font",
  },
  nav: [
    { label: "Widgets", href: "#widgets" },
    { label: "Customize", href: "#customize" },
    { label: "Wallpapers", href: "#wallpapers" },
    { label: "Features", href: "#features" },
  ],
} as const;
