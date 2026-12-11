"use client";

import { Printer, X } from "lucide-react";
import { Locale, PROFILE, PROJECTS, SKILLS, TRANSLATIONS } from "@/data/translations";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
}

export default function CvModal({ open, onClose, locale }: CvModalProps) {
  if (!open) return null;

  const cv = TRANSLATIONS[locale].cv;
  const about = TRANSLATIONS[locale].about;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="clean-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 text-zinc-800 shadow-2xl dark:text-zinc-200 sm:p-10 print:border-none print:bg-white print:text-black"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <span className="font-mono text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {cv.title}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Printer className="h-3.5 w-3.5" />
              {cv.print}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border-b border-zinc-200 pb-5 dark:border-zinc-800">
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white print:text-black">
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400 print:text-blue-700">
              Python Backend Developer · Vibe Coder
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">
              <span>Web: {PROFILE.domain}</span>
              <span>Telegram: {PROFILE.telegramHandle}</span>
              <span>Email: {PROFILE.email}</span>
              <span>Instagram: {PROFILE.instagramHandle}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400 print:text-blue-700">
              {cv.summaryTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 print:text-zinc-800">
              {about.bio1} {about.bio2}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400 print:text-blue-700">
              {cv.educationTitle}
            </h3>
            <div className="mt-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60 print:border-zinc-200 print:bg-zinc-50">
              <div className="text-sm font-bold text-zinc-900 dark:text-white print:text-black">
                {cv.educationItem}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
                {cv.educationDesc}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400 print:text-blue-700">
              {cv.skillsTitle}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <span
                  key={s.name}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 print:border-zinc-300 print:bg-zinc-100 print:text-zinc-900"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400 print:text-blue-700">
              {cv.projectsTitle}
            </h3>
            <div className="mt-2 space-y-2.5">
              {PROJECTS.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/50 print:border-zinc-200 print:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-zinc-900 dark:text-white print:text-black">
                      {p.title}
                    </span>
                    <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 print:text-blue-700">
                      {p.tags.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
                    {p[locale].description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
