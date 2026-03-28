import Link from "next/link";
import { site } from "@/constants/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/75 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 text-[0.95rem] font-semibold tracking-tight text-zinc-50 transition-colors hover:text-white"
        >
          {site.brand}
        </Link>

        <nav
          className="hidden max-w-2xl flex-1 flex-wrap items-center justify-center gap-x-0.5 gap-y-1 md:flex lg:max-w-none lg:gap-x-1"
          aria-label="Secciones principales"
        >
          {site.nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100 lg:px-3 lg:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={site.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:px-5 sm:py-2.5"
        >
          {site.nav.ctaLabel}
        </a>
      </div>
    </header>
  );
}
