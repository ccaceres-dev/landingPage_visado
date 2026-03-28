import Link from "next/link";
import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { mailtoHref, site } from "@/constants/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-zinc-50"
            >
              {site.brand}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
              {site.footer.tagline}
            </p>
          </div>
          <nav
            className="flex flex-col gap-3 text-sm lg:col-span-3"
            aria-label="En el sitio"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
              Secciones
            </span>
            {site.nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-zinc-400 transition hover:text-zinc-200"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4 sm:items-start lg:col-span-5 lg:items-end">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600 lg:text-right">
              Conectar
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-400 lg:justify-end">
              <a
                href={mailtoHref()}
                className="inline-flex items-center gap-2 transition hover:text-zinc-200"
              >
                <Mail className="size-4 shrink-0" aria-hidden />
                <span>{site.links.email}</span>
              </a>
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-zinc-200"
              >
                <MessageCircle className="size-4 shrink-0" aria-hidden />
                <span>WhatsApp</span>
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-zinc-200"
              >
                <Linkedin className="size-4 shrink-0" aria-hidden />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        <p className="mt-14 max-w-3xl text-xs leading-relaxed text-zinc-600">
          {site.footer.legal}
        </p>
        <p className="mt-8 text-center text-sm text-zinc-600 sm:text-left">
          © {year} {site.footer.copyrightName}
        </p>
      </div>
    </footer>
  );
}
