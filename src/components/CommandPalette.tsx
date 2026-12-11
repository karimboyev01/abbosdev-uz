"use client";

import { useEffect, useMemo, useState } from "react";
import { Command, ExternalLink, Hash, Terminal, X } from "lucide-react";
import { Locale, PROJECTS, TRANSLATIONS } from "@/data/translations";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  onOpenTerminal: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  locale,
  onOpenTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const t = TRANSLATIONS[locale].palette;
  const nav = TRANSLATIONS[locale].nav;

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const sections = useMemo(
    () => [
      { id: "about", label: nav.about, href: "#about" },
      { id: "skills", label: nav.skills, href: "#skills" },
      { id: "services", label: nav.services, href: "#services" },
      { id: "projects", label: nav.projects, href: "#projects" },
      { id: "calculator", label: nav.calculator, href: "#calculator" },
      { id: "contact", label: nav.contact, href: "#contact" },
    ],
    [nav]
  );

  const q = query.trim().toLowerCase();
  const filteredSections = sections.filter((s) =>
    s.label.toLowerCase().includes(q)
  );
  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.tags.some((tag) => tag.toLowerCase().includes(q))
  );
  const showTerminalAction =
    !q ||
    t.openTerminal.toLowerCase().includes(q) ||
    "bash".includes(q) ||
    "terminal".includes(q);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="clean-card w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
          <Command className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3">
          {showTerminalAction && (
            <div className="mb-3">
              <div className="px-2 pb-1.5 font-mono text-[11px] font-bold text-zinc-400 uppercase">
                {t.actionsTitle}
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTerminal();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/40"
              >
                <Terminal className="h-4 w-4" />
                <span>{t.openTerminal}</span>
              </button>
            </div>
          )}

          {filteredSections.length > 0 && (
            <div className="mb-3">
              <div className="px-2 pb-1.5 font-mono text-[11px] font-bold text-zinc-400 uppercase">
                {t.sectionsTitle}
              </div>
              {filteredSections.map((sec) => (
                <a
                  key={sec.id}
                  href={sec.href}
                  onClick={onClose}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
                >
                  <Hash className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{sec.label}</span>
                </a>
              ))}
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 font-mono text-[11px] font-bold text-zinc-400 uppercase">
                {t.projectsTitle}
              </div>
              {filteredProjects.map((proj) => (
                <a
                  key={proj.id}
                  href={proj.liveUrl || "#projects"}
                  target={proj.liveUrl ? "_blank" : undefined}
                  rel={proj.liveUrl ? "noreferrer" : undefined}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
                >
                  <span>{proj.title}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                    {proj.tags[0]}
                    {proj.liveUrl && <ExternalLink className="h-3 w-3" />}
                  </span>
                </a>
              ))}
            </div>
          )}

          {!showTerminalAction &&
            filteredSections.length === 0 &&
            filteredProjects.length === 0 && (
              <div className="py-8 text-center text-xs text-zinc-500">
                {t.noResults}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
