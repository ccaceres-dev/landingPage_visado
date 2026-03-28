"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/constants/content";

export function FinalCtaSection() {
  return (
    <FadeIn as="section" className="border-t border-white/10 bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl">
          {site.ctaBand.title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-zinc-400">
          {site.ctaBand.subtitle}
        </p>
        <a
          href={site.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-sky-500 px-10 py-4 text-base font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:scale-[1.02] hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          {site.ctaBand.buttonLabel}
        </a>
      </div>
    </FadeIn>
  );
}
