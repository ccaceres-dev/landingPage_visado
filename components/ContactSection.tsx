"use client";

import { Mail, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { mailtoHref, site } from "@/constants/content";

export function ContactSection() {
  return (
    <section
      id={site.contact.id}
      aria-labelledby="contact-title"
      className="border-b border-white/5 bg-zinc-900/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-start lg:gap-20">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
              {site.contact.eyebrow}
            </p>
            <h2
              id="contact-title"
              className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
            >
              {site.contact.title}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
              {site.contact.lead}
            </p>
            <p className="mt-6 text-sm text-zinc-500">{site.contact.note}</p>
          </FadeIn>

          <FadeIn>
            <div className="flex flex-col gap-4 sm:max-w-md lg:ml-auto">
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-950/60 px-6 py-5 transition hover:border-sky-500/40 hover:bg-zinc-950"
              >
                <span
                  className="flex size-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400"
                  aria-hidden
                >
                  <MessageCircle className="size-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-base font-medium text-zinc-100">
                    Iniciar conversación
                  </span>
                </span>
              </a>
              <a
                href={mailtoHref()}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-950/60 px-6 py-5 transition hover:border-white/20 hover:bg-zinc-950"
              >
                <span
                  className="flex size-12 items-center justify-center rounded-xl bg-white/5 text-zinc-300"
                  aria-hidden
                >
                  <Mail className="size-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Correo
                  </span>
                  <span className="mt-1 block truncate text-base font-medium text-zinc-100">
                    {site.links.email}
                  </span>
                </span>
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
