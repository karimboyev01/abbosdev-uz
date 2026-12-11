"use client";

import { CheckCircle2, FileText } from "lucide-react";
import { Locale, SKILLS, TRANSLATIONS } from "@/data/translations";

interface AboutAndSkillsProps {
  locale: Locale;
  onOpenCv: () => void;
}

export default function AboutAndSkills({ locale, onOpenCv }: AboutAndSkillsProps) {
  const about = TRANSLATIONS[locale].about;
  const skills = TRANSLATIONS[locale].skills;

  const terminalStatus =
    locale === "uz"
      ? '"o\'rganmoqda va yaratmoqda"'
      : locale === "ru"
        ? '"учится и создаёт"'
        : '"learning and building"';

  return (
    <>
      <section id="about" className="border-b border-zinc-800/80 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold text-blue-400">
                # {about.title}
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                {about.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111113] px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-blue-500/50 hover:text-blue-300"
            >
              <FileText className="h-4 w-4 text-blue-400" />
              {about.cvButton}
            </button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="dev-card rounded-2xl p-6 lg:col-span-7">
              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                {about.bio1}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {about.bio2}
              </p>

              <div className="mt-5 rounded-xl border border-zinc-800 bg-[#0a0a0a] p-4 font-mono text-xs">
                <div className="text-zinc-500">&gt;&gt;&gt; developer.status</div>
                <div className="mt-1 text-emerald-400">{terminalStatus}</div>
              </div>
            </div>

            <div className="dev-card rounded-2xl p-6 lg:col-span-5">
              <ul className="space-y-3">
                {about.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800 pt-5">
                {about.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-lg border border-zinc-800 bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-zinc-800/80 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="font-mono text-xs font-semibold text-blue-400">
            # {skills.title}
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            {skills.heading}
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="dev-card dev-card-hover rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[11px] text-blue-400">
                    {skill.level}
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-xs text-zinc-500">
                  {skill.group}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
