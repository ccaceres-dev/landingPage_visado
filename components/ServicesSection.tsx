"use client";

import { FileCheck, MapPin, Route, type LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { site, type ServiceIconId } from "@/constants/content";

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  fileCheck: FileCheck,
  route: Route,
  mapPin: MapPin,
};

export function ServicesSection() {
  return (
    <section
      id={site.services.id}
      aria-labelledby="services-title"
      className="border-b border-white/5 bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-400/90">
            Servicios
          </p>
          <h2
            id="services-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            {site.services.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-zinc-400">
            {site.services.subtitle}
          </p>
        </FadeIn>

        <div className="mt-16 divide-y divide-white/10">
          {site.services.items.map((item) => {
            const Icon = SERVICE_ICONS[item.icon];
            return (
              <FadeIn key={item.title}>
                <article className="grid gap-8 py-12 sm:grid-cols-[auto_1fr] sm:gap-12 sm:py-14 lg:gap-16">
                  <div
                    className="flex size-12 shrink-0 items-center justify-center text-sky-400"
                    aria-hidden
                  >
                    <Icon className="size-7" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                      {item.description}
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
