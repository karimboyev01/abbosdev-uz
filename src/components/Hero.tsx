"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";
import { Locale, PROFILE, TRANSLATIONS } from "@/data/translations";

interface HeroProps {
  locale: Locale;
}

export default function Hero({ locale }: HeroProps) {
  const t = TRANSLATIONS[locale].hero;
  const [hasAvatar, setHasAvatar] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setHasAvatar(true);
    img.src = PROFILE.avatarPath;
  }, []);

  const greeting =
    locale === "uz"
      ? "Salom, men"
      : locale === "ru"
        ? "Привет, я"
        : "Hi, I'm";

  const statusText =
    locale === "uz"
      ? "Yangi imkoniyatlarga ochiq"
      : locale === "ru"
        ? "Открыт к новым проектам"
        : "Open to new opportunities";

  return (
    <section id="top" className="hero-grid border-b border-zinc-800/80 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left intro */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111113] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>{statusText}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {greeting}{" "}
              <span className="text-blue-400">{PROFILE.fullName}</span>
            </h1>

            <p className="mt-3 font-mono text-sm text-amber-300/90 sm:text-base">
              {"// "}Python Backend Developer &amp; Vibe Coder
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                {t.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111113] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
              >
                {t.secondaryCta}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111113] px-3 py-1.5 font-mono text-zinc-300 transition hover:border-blue-500/50 hover:text-blue-300"
              >
                <Send className="h-3.5 w-3.5 text-blue-400" />
                {PROFILE.telegramHandle}
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111113] px-3 py-1.5 font-mono text-zinc-300 transition hover:border-blue-500/50 hover:text-blue-300"
              >
                <Mail className="h-3.5 w-3.5 text-blue-400" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right developer.py editor card */}
          <div className="lg:col-span-5">
            <div className="dev-card overflow-hidden rounded-2xl shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 bg-[#16161a] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  developer.py · PYTHON 3.12
                </span>
              </div>

              <div className="flex items-center gap-4 border-b border-zinc-800/80 bg-[#0e0e11] px-5 py-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-emerald-500/40 bg-zinc-900 shadow-[0_0_20px_rgba(16,185,129,0.18)]">
                  {hasAvatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={PROFILE.avatarPath}
                      alt={PROFILE.fullName}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-sm font-bold text-blue-400">
                      AK
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    {PROFILE.fullName}
                  </div>
                  <div className="font-mono text-xs text-zinc-400">
                    {PROFILE.domain} · Axborot xavfsizligi
                  </div>
                </div>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-zinc-300">
                <code>
                  <span className="text-blue-400">class</span>{" "}
                  <span className="text-amber-300">Developer</span>:{"\n"}
                  {"  "}name ={" "}
                  <span className="text-emerald-400">&quot;{PROFILE.fullName}&quot;</span>
                  {"\n"}
                  {"  "}role ={" "}
                  <span className="text-emerald-400">&quot;Backend &amp; Vibe Coder&quot;</span>
                  {"\n"}
                  {"  "}stack = [
                  <span className="text-emerald-400">&quot;Python&quot;</span>,{" "}
                  <span className="text-emerald-400">&quot;Django&quot;</span>,{" "}
                  <span className="text-emerald-400">&quot;FastAPI&quot;</span>]
                  {"\n"}
                  {"  "}bots ={" "}
                  <span className="text-emerald-400">&quot;aiogram + PostgreSQL&quot;</span>
                  {"\n"}
                  {"  "}status ={" "}
                  <span className="text-emerald-400">&quot;o&apos;rganmoqda va yaratmoqda&quot;</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
