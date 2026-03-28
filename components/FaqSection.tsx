"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/constants/content";

export function FaqSection() {
  return (
    <section
      id={site.faq.id}
      aria-labelledby="faq-title"
      className="border-b border-white/5 bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
            {site.faq.eyebrow}
          </p>
          <h2
            id="faq-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            {site.faq.title}
          </h2>
        </FadeIn>

        <div className="mt-14 space-y-3">
          {site.faq.items.map((item) => (
            <FadeIn key={item.q}>
              <div className="rounded-2xl border border-white/10 bg-zinc-900/30 transition hover:border-white/15">
                <details className="group open:bg-zinc-900/50">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 text-left text-base font-medium text-zinc-100 outline-none marker:content-none focus-visible:ring-2 focus-visible:ring-sky-400/50 sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">{item.q}</span>
                    <span
                      className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-lg leading-none text-zinc-500 transition group-open:rotate-45 group-open:text-sky-400"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <div className="border-t border-white/5 px-5 pb-5 pt-0 text-sm leading-relaxed text-zinc-400 sm:px-6 sm:text-base">
                    {item.a}
                  </div>
                </details>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
