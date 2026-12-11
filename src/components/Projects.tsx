"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ExternalLink,
  Eye,
  LayoutGrid,
  List,
  Search,
  Star,
  X,
} from "lucide-react";
import { Locale, PROJECTS, ProjectItem, TRANSLATIONS } from "@/data/translations";

interface ProjectsProps {
  locale: Locale;
}

export default function Projects({ locale }: ProjectsProps) {
  const t = TRANSLATIONS[locale].projects;
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const featured = useMemo(() => PROJECTS.find((p) => p.featured), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!q) return true;
      const loc = p[locale];
      return (
        p.title.toLowerCase().includes(q) ||
        loc.subtitle.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [filter, search, locale]);

  return (
    <section id="projects" className="border-b border-zinc-800/80 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs font-semibold text-blue-400">
            # {t.title}
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            {t.heading}
          </h2>
        </div>

        {featured && (
          <div className="dev-card dev-card-hover mb-8 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-400">
                  <Star className="h-3.5 w-3.5 fill-blue-400 text-blue-400" />
                  {t.featuredBadge}
                </div>
                <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-amber-300/90 sm:text-sm">
                  {featured[locale].subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {featured[locale].description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-800 bg-[#0a0a0a] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    {t.openSite}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0a0a0a] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-700"
                >
                  <Eye className="h-4 w-4 text-blue-400" />
                  {t.quickView}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {t.filters.map((f) => {
              const count =
                f.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
                    filter === f.id
                      ? "bg-blue-600 text-white"
                      : "border border-zinc-800 bg-[#111113] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  {f.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-xl border border-zinc-800 bg-[#111113] py-2 pr-3 pl-9 text-xs text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex rounded-xl border border-zinc-800 bg-[#111113] p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                title={t.viewCards}
                className={`rounded-lg p-1.5 transition ${
                  viewMode === "grid"
                    ? "bg-blue-600 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                title={t.viewList}
                className={`rounded-lg p-1.5 transition ${
                  viewMode === "list"
                    ? "bg-blue-600 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="dev-card rounded-2xl p-10 text-center text-sm text-zinc-500">
            {t.empty}
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <div
                key={project.id}
                className="dev-card dev-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-zinc-800/80 pb-2.5 font-mono text-[11px]">
                    <span className="text-zinc-500">project_0{idx + 1}</span>
                    <span className="text-blue-400">{project[locale].role}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-800 bg-[#0a0a0a] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {project[locale].description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {t.quickView}
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-300 transition hover:text-white"
                    >
                      {t.openSite}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="dev-card dev-card-hover flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white">
                      {project.title}
                    </h3>
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-800 bg-[#0a0a0a] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                    {project[locale].description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="rounded-lg border border-zinc-800 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-300 hover:border-zinc-700"
                  >
                    {t.quickView}
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      {t.openSite}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="dev-card relative w-full max-w-lg rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="font-mono text-xs font-semibold text-blue-400 uppercase">
              {selectedProject[locale].role}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-white">
              {selectedProject.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-amber-300/90">
              {selectedProject[locale].subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedProject[locale].details}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-zinc-800 bg-[#0a0a0a] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {selectedProject.liveUrl && (
              <div className="mt-6 flex justify-end">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  {t.openSite}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
