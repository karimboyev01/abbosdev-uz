"use client";

import { useEffect, useState } from "react";
import { Locale } from "@/data/translations";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutAndSkills from "@/components/AboutAndSkills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import ExperienceAndEducation from "@/components/ExperienceAndEducation";
import Calculator from "@/components/Calculator";
import ContactAndFooter from "@/components/ContactAndFooter";
import CommandPalette from "@/components/CommandPalette";
import TerminalModal from "@/components/TerminalModal";
import CvModal from "@/components/CvModal";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("uz");
  const [activeSection, setActiveSection] = useState<string>("about");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setTerminalOpen(false);
        setCvOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const ids = [
      "about",
      "skills",
      "services",
      "projects",
      "experience",
      "calculator",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <Hero locale={locale} />
        <AboutAndSkills locale={locale} onOpenCv={() => setCvOpen(true)} />
        <Services locale={locale} />
        <Projects locale={locale} />
        <ExperienceAndEducation locale={locale} />
        <Calculator locale={locale} />
        <ContactAndFooter locale={locale} />
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        locale={locale}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
      <CvModal
        open={cvOpen}
        onClose={() => setCvOpen(false)}
        locale={locale}
      />
    </div>
  );
}
