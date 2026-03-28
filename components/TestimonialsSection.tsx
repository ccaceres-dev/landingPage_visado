"use client";

import { FadeIn } from "@/components/FadeIn";
import { site } from "@/constants/content";

export function TestimonialsSection() {
  return (
    <section
      id={site.testimonials.id}
      aria-labelledby="testimonials-title"
      className="border-b border-white/5 bg-zinc-900/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
            {site.testimonials.eyebrow}
          </p>
          <h2
            id="testimonials-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            {site.testimonials.title}
          </h2>
        </FadeIn>

        <div className="mt-20 space-y-16 sm:space-y-20">
          {site.testimonials.items.map((item) => (
            <FadeIn key={item.name}>
              <figure className="mx-auto max-w-3xl">
                <blockquote className="text-2xl font-medium leading-snug tracking-tight text-zinc-100 sm:text-3xl sm:leading-tight">
                  <span className="text-sky-500/80" aria-hidden>
                    &ldquo;
                  </span>
                  {item.quote}
                  <span className="text-sky-500/80" aria-hidden>
                    &rdquo;
                  </span>
                </blockquote>
                <figcaption className="mt-8 flex flex-col gap-1 border-t border-white/10 pt-8 text-sm text-zinc-400 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="font-medium text-zinc-200">{item.name}</span>
                  <span className="text-zinc-500">{item.context}</span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
