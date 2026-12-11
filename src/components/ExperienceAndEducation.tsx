"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { Locale } from "@/data/translations";

interface ExperienceAndEducationProps {
  locale: Locale;
}

export default function ExperienceAndEducation({
  locale,
}: ExperienceAndEducationProps) {
  const copy = {
    uz: {
      expTag: "# Tajriba",
      expTitle: "Tajribam",
      expRole: "Python Backend Developer & Vibe Coder",
      expPeriod: "2026 — Hozirgacha",
      expBullets: [
        "Python, Django va FastAPI yordamida REST API backendlar yaratish",
        "aiogram 3 va PostgreSQL asosida Telegram botlar ishlab chiqish",
        "Vibe Coding va AI vositalari yordamida tezkor veb-platformalar (MMS Market) yasash",
        "Ma'lumotlar bazasi (PostgreSQL, SQLite) arxitekturasi bilan ishlash",
      ],
      eduTag: "# Ta'lim",
      eduTitle: "Ta'lim",
      eduSchool: "Universitet talabasi",
      eduMajor: "Yo'nalish: Axborot xavfsizligi",
      eduDesc:
        "Axborot xavfsizligi yo'nalishida tahsil olish bilan birga, hozirda Python Backend dasturlash kursida faol o'qib, amaliy loyihalar yaratib kelmoqdaman.",
    },
    ru: {
      expTag: "# Опыт",
      expTitle: "Опыт работы",
      expRole: "Python Backend Developer & Vibe Coder",
      expPeriod: "2026 — Настоящее время",
      expBullets: [
        "Разработка REST API бэкендов на Python, Django и FastAPI",
        "Создание Telegram-ботов на aiogram 3 и PostgreSQL",
        "Быстрая разработка веб-платформ (MMS Market) с помощью Vibe Coding",
        "Проектирование баз данных (PostgreSQL, SQLite)",
      ],
      eduTag: "# Образование",
      eduTitle: "Образование",
      eduSchool: "Студент университета",
      eduMajor: "Направление: Информационная безопасность",
      eduDesc:
        "Параллельно с обучением по направлению «Информационная безопасность» прохожу курс Python Backend разработки и создаю практические проекты.",
    },
    en: {
      expTag: "# Experience",
      expTitle: "Experience",
      expRole: "Python Backend Developer & Vibe Coder",
      expPeriod: "2026 — Present",
      expBullets: [
        "Building REST API backends with Python, Django, and FastAPI",
        "Developing Telegram bots powered by aiogram 3 and PostgreSQL",
        "Shipping rapid web MVPs (MMS Market) using Vibe Coding & AI tools",
        "Designing relational databases with PostgreSQL and SQLite",
      ],
      eduTag: "# Education",
      eduTitle: "Education",
      eduSchool: "University Student",
      eduMajor: "Major: Information Security",
      eduDesc:
        "Studying Information Security at university while actively completing a Python Backend development course and building real-world projects.",
    },
  }[locale];

  return (
    <section id="experience" className="border-b border-zinc-800/80 py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
        <div className="dev-card rounded-2xl p-6 sm:p-8">
          <span className="font-mono text-xs font-semibold text-blue-400">
            {copy.expTag}
          </span>
          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">{copy.expTitle}</h2>
            <Briefcase className="h-5 w-5 text-blue-400" />
          </div>

          <div className="mt-6 border-l-2 border-blue-500/40 pl-4">
            <div className="text-base font-bold text-white">{copy.expRole}</div>
            <div className="mt-0.5 font-mono text-xs text-amber-300/90">
              {copy.expPeriod}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              {copy.expBullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="dev-card rounded-2xl p-6 sm:p-8">
          <span className="font-mono text-xs font-semibold text-blue-400">
            {copy.eduTag}
          </span>
          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">{copy.eduTitle}</h2>
            <GraduationCap className="h-5 w-5 text-blue-400" />
          </div>

          <div className="mt-6 rounded-xl border border-zinc-800 bg-[#0a0a0a] p-5">
            <div className="text-base font-bold text-white">{copy.eduSchool}</div>
            <div className="mt-1 font-mono text-xs text-blue-400">
              {copy.eduMajor}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {copy.eduDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
