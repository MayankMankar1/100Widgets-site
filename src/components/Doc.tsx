import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

export type DocSection = { id: string; title: string; body: ReactNode };

/**
 * The layout for reading pages (privacy, terms, support, deletion): a big heading, an optional
 * summary, then sections with a contents list that stays in view on wide screens. No entrance
 * animations: these pages must be readable at once, by people and by Play's reviewers.
 */
export function Doc({
  title,
  lede,
  updated,
  summary,
  sections,
}: {
  title: string;
  lede: ReactNode;
  updated?: string;
  summary?: ReactNode[];
  sections: DocSection[];
}) {
  return (
    <>
      <Nav />
      <main id="top" className="mx-auto max-w-[1600px] px-6 pt-32 pb-24 sm:px-10 lg:px-[5.5%] lg:pt-44 lg:pb-36">
        <header>
          <h1 className="max-w-[16ch] text-[clamp(2.5rem,5.4vw,5.25rem)] leading-[1.02] font-extrabold tracking-[-0.045em]">
            {title}
          </h1>
          <p className="mt-6 max-w-[38rem] text-[18px] leading-[1.6] text-fg-2">{lede}</p>
          {updated && <p className="mt-4 text-[14px] text-fg-3">Last updated {updated}</p>}
        </header>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[240px_minmax(0,44rem)] lg:gap-20">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-28 border-l border-line">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-5 text-[14px] text-fg-2 transition-colors duration-200 hover:border-accent hover:text-fg"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            {summary && (
              <ul className="mb-14 grid gap-px overflow-hidden rounded-card border border-line bg-line">
                {summary.map((item, i) => (
                  <li key={i} className="bg-raised-1 px-6 py-4 text-[16px] leading-[1.6] text-fg">
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <div className="doc-body flex flex-col gap-14">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2>{s.title}</h2>
                  {s.body}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/** The public contact address, or a plain note while it hasn't been set (content/site.ts). */
export function ContactEmail({ subject }: { subject?: string }) {
  if (!site.contactEmail) return <strong>our support address (to be added here before launch)</strong>;
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return <a href={`mailto:${site.contactEmail}${query}`}>{site.contactEmail}</a>;
}

/** Name and explanation pairs: permissions, what's stored and so on. */
export function Terms({ items }: { items: { name: ReactNode; text: ReactNode }[] }) {
  return (
    <dl className="mt-6 border-t border-line">
      {items.map((item, i) => (
        <div key={i} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
          <dt className="font-semibold text-fg">{item.name}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
