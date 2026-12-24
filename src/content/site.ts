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
  /**
   * The public contact address, shown on the support and legal pages and used in the Play listing.
   * REQUIRED before launch: Google Play wants a working privacy contact. While empty, those pages
   * say the address is still to come.
   */
  contactEmail: "mayankmankar9876@gmail.com",
  /** The developer name, exactly as on Google Play. Optional: the policy already names the app. */
  developer: "",
  /** Country or state whose law covers the terms. Empty leaves that sentence out. */
  governingLaw: "",
  /** Change this whenever the wording of the privacy policy or terms changes. */
  legalUpdated: "December 25, 2026",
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
    { label: "Widgets", href: "/#widgets" },
    { label: "Customize", href: "/#customize" },
    { label: "Support", href: "/support/" },
  ],
  footer: [
    {
      title: "Explore",
      links: [
        { label: "Widgets", href: "/#widgets" },
        { label: "Customize", href: "/#customize" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Contact and support", href: "/support/" },
        { label: "Delete your data", href: "/delete-data/" },
        { label: "Account deletion", href: "/delete-account/" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy/" },
        { label: "Terms of Service", href: "/terms/" },
      ],
    },
  ],
} as const;
