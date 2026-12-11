"use client";

import { ArrowUp, Mail, MapPin, Send } from "lucide-react";
import { Locale, PROFILE, TRANSLATIONS } from "@/data/translations";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ContactAndFooterProps {
  locale: Locale;
}

export default function ContactAndFooter({ locale }: ContactAndFooterProps) {
  const c = TRANSLATIONS[locale].contact;
  const f = TRANSLATIONS[locale].footer;

  const cardIcons = [
    <Send key="tg" className="h-4 w-4 text-blue-400" />,
    <Mail key="em" className="h-4 w-4 text-blue-400" />,
    <InstagramIcon key="ig" className="h-4 w-4 text-blue-400" />,
    <MapPin key="loc" className="h-4 w-4 text-blue-400" />,
  ];

  const cardHrefs = [
    PROFILE.telegramUrl,
    `mailto:${PROFILE.email}`,
    PROFILE.instagramUrl,
    undefined,
  ];

  return (
    <>
      <section id="contact" className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="dev-card rounded-2xl p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="font-mono text-xs font-semibold text-blue-400">
                  # {c.title}
                </span>
                <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {c.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {c.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" />
                  {c.telegramCta}
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0a0a0a] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-700"
                >
                  <Mail className="h-4 w-4 text-blue-400" />
                  {c.emailCta}
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.cards.map((card, idx) => {
                const href = cardHrefs[idx];
                const inner = (
                  <div className="rounded-xl border border-zinc-800 bg-[#0a0a0a] p-4 transition hover:border-blue-500/40">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      {cardIcons[idx]}
                      <span>{card.label}</span>
                    </div>
                    <div className="mt-2 truncate font-mono text-xs font-semibold text-zinc-100 sm:text-sm">
                      {card.value}
                    </div>
                  </div>
                );
                return href ? (
                  <a
                    key={card.label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={card.label}>{inner}</div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="no-print border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <div className="font-mono font-bold text-zinc-300">
            <span className="text-blue-400">&gt;</span> {PROFILE.fullName}
          </div>
          <div>
            © 2026 {PROFILE.fullName}. {f.rights}
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 font-mono text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            {f.top}
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
