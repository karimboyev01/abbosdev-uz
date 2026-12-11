"use client";

import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { Locale, PROFILE, TRANSLATIONS } from "@/data/translations";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  activeSection: string;
  onOpenPalette: () => void;
}

export default function Navbar({
  locale,
  onLocaleChange,
  activeSection,
  onOpenPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[locale].nav;

  const links = [
    { id: "about", label: t.about, href: "#about" },
    { id: "skills", label: t.skills, href: "#skills" },
    { id: "projects", label: t.projects, href: "#projects" },
    { id: "experience", label: locale === "uz" ? "Tajriba" : locale === "ru" ? "Опыт" : "Experience", href: "#experience" },
    { id: "contact", label: t.contact, href: "#contact" },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-bold text-white transition hover:text-blue-400 sm:text-base"
        >
          <span className="text-blue-400">&gt;</span>
          <span>{PROFILE.fullName}</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-400"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-blue-500" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            title={t.cmdHint}
            className="hidden items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111113] px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-blue-500/50 hover:text-blue-300 sm:inline-flex"
          >
            <Terminal className="h-3.5 w-3.5 text-blue-400" />
            <span>⌘K</span>
          </button>

          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-lg border border-zinc-800 bg-[#111113] p-0.5 text-xs font-semibold"
          >
            {(["uz", "ru", "en"] as Locale[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLocaleChange(lang)}
                className={`rounded-md px-2 py-1 uppercase transition ${
                  locale === lang
                    ? "bg-blue-600 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex rounded-lg border border-zinc-800 p-1.5 text-zinc-300 lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#0a0a0a] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-900 hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="flex items-center gap-2 rounded-lg border border-zinc-800 px-3 py-2 font-mono text-xs text-blue-400"
            >
              <Terminal className="h-4 w-4" />
              {t.cmdHint} (⌘K)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
