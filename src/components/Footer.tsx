import { site } from "@/content/site";
import { PlayButton, Wordmark } from "./ui";

/** Every page's footer. On phones it's also the way around the site: the top bar hides its links. */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1600px] px-6 pt-16 pb-10 sm:px-10 lg:px-[5.5%] lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
          <div>
            <a href="/#top" aria-label={`${site.name}, home`} className="inline-block text-[34px]">
              <Wordmark />
            </a>
            <p className="mt-5 max-w-[24rem] text-[15px] leading-[1.6] text-fg-2">{site.description}</p>
            <div className="mt-7">
              <PlayButton playUrl={site.playUrl} />
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
            {site.footer.map((group) => (
              <div key={group.title}>
                <h2 className="text-[13px] font-semibold text-fg-3">{group.title}</h2>
                <ul className="mt-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-block py-1.5 text-[15px] font-medium text-fg-2 transition-colors duration-200 hover:text-fg"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-fg-3 sm:flex-row sm:justify-between">
          <p>© 2026 {site.developer || site.name}</p>
          <p>Google Play and Android are trademarks of Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}
