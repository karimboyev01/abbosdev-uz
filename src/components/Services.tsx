"use client";

import { Bot, Server, Zap, Cpu } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";

interface ServicesProps {
  locale: Locale;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  telegram: <Bot className="h-5 w-5 text-blue-400" />,
  backend: <Server className="h-5 w-5 text-blue-400" />,
  vibe: <Zap className="h-5 w-5 text-amber-300" />,
  automation: <Cpu className="h-5 w-5 text-emerald-400" />,
};

export default function Services({ locale }: ServicesProps) {
  const t = TRANSLATIONS[locale].services;

  return (
    <section id="services" className="border-b border-zinc-800/80 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400">
              # {t.title}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              {t.heading}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
            {t.note}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {t.items.map((service) => (
            <div
              key={service.id}
              className="dev-card dev-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#0a0a0a]">
                    {SERVICE_ICONS[service.id]}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-800 bg-[#0a0a0a] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {service.desc}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-800/80 pt-4">
                <a
                  href="#calculator"
                  className="inline-flex items-center font-mono text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  {t.orderCta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
