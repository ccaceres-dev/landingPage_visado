"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/constants/content";

export function ProcessSection() {
  return (
    <section
      id={site.process.id}
      aria-labelledby="process-title"
      className="border-b border-white/5 bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
            {site.process.eyebrow}
          </p>
          <h2
            id="process-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            {site.process.title}
          </h2>
        </FadeIn>

        <ol className="relative mt-20 max-w-3xl border-l border-white/10 pl-8 sm:pl-10">
          {site.process.steps.map((step, index) => (
            <FadeIn key={step.title}>
              <li className="relative pb-16 last:pb-0">
                <span
                  className="absolute -left-8 flex size-8 items-center justify-center rounded-full border border-sky-500/40 bg-zinc-950 text-sm font-semibold text-sky-300 sm:-left-[2.125rem] sm:size-9"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-zinc-50 sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-400 sm:text-lg">
                  {step.description}
                </p>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
