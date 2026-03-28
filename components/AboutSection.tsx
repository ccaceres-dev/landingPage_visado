"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/constants/content";

export function AboutSection() {
  return (
    <section
      id={site.about.id}
      aria-labelledby="about-title"
      className="border-b border-white/5 bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
                {site.about.eyebrow}
              </p>
              <h2
                id="about-title"
                className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-zinc-50 sm:text-4xl lg:text-[2.35rem]"
              >
                {site.about.title}
              </h2>
            </div>
            <div className="space-y-6 border-t border-white/10 pt-10 text-base leading-[1.75] text-zinc-400 lg:col-span-7 lg:border-t-0 lg:pt-2 lg:text-lg">
              <p className="text-zinc-100">{site.about.lead}</p>
              <p>{site.about.body}</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
