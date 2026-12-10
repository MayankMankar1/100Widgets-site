import type { ComponentProps, ReactNode } from "react";

/** The brand mark, as on V2's splash: "100" in Doto, "widgets" in Manrope Bold. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.18em] leading-none ${className}`}>
      <span className="font-dot font-extrabold tracking-[-0.04em] text-accent">100</span>
      <span className="font-bold tracking-[-0.045em]">widgets</span>
    </span>
  );
}

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap select-none " +
  "transition-[background-color,border-color,color,transform] duration-200 ease-soft " +
  "active:scale-[0.97]";

const sizes = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-12 px-6 text-[15px]",
} as const;

const variants = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  ghost: "border border-line-strong text-fg hover:bg-white/[0.06] hover:border-white/25",
} as const;

type ButtonProps = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({ variant = "primary", size = "md", className = "", ...rest }: ButtonProps) {
  return <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest} />;
}

/** A plain play triangle. Not Google's logo, which comes with its own badge rules. */
function PlayGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M4 2.6v10.8c0 .8.9 1.3 1.6.9l9-5.4c.6-.4.6-1.4 0-1.8l-9-5.4C4.9 1.3 4 1.8 4 2.6Z" fill="currentColor" />
    </svg>
  );
}

/**
 * The Google Play button. Until the listing is live (`playUrl` empty) it says "Soon" and is not a
 * link, so the site never sends anyone to a page that doesn't exist.
 */
export function PlayButton({ playUrl, size = "md", label = "Get it on Google Play" }: { playUrl: string; size?: keyof typeof sizes; label?: string }) {
  const content: ReactNode = (
    <>
      <PlayGlyph className={size === "sm" ? "size-3" : "size-3.5"} />
      {label}
      {!playUrl && (
        <span className="rounded-full bg-accent-ink/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em]">
          Soon
        </span>
      )}
    </>
  );
  if (playUrl) {
    return (
      <Button href={playUrl} size={size} target="_blank" rel="noopener">
        {content}
      </Button>
    );
  }
  return (
    <span
      className={`${base} ${sizes[size]} cursor-default bg-accent text-accent-ink active:scale-100`}
      aria-label={`${label}, coming soon`}
    >
      {content}
    </span>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** Small uppercase label above a heading, in the dot-matrix face. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-dot text-[15px] font-extrabold uppercase tracking-[0.14em] text-accent ${className}`}>
      {children}
    </p>
  );
}
