"use client";

import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { site } from "@/constants/content";

export function PortfolioSection() {
  return (
    <section
      id={site.portfolio.id}
      aria-labelledby="portfolio-title"
      className="border-b border-white/5 bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
            {site.portfolio.eyebrow}
          </p>
          <h2
            id="portfolio-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            {site.portfolio.title}
          </h2>
        </FadeIn>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {site.portfolio.items.map((item, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <FadeIn key={item.title}>
                <article className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/10 ${
                      imageFirst ? "" : "lg:order-2"
                    }`}
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent"
                      aria-hidden
                    />
                  </div>
                  <div className={imageFirst ? "" : "lg:order-1"}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-400/90">
                      {item.tag}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
                      {item.outcome}
                    </p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
