"use client";

import { useState } from "react";
import { Terminal, X } from "lucide-react";
import { PROFILE, PROJECTS, SKILLS } from "@/data/translations";

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
}

interface LogLine {
  type: "cmd" | "out";
  text: string;
}

export default function TerminalModal({ open, onClose }: TerminalModalProps) {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogLine[]>([
    {
      type: "out",
      text: `${PROFILE.domain} — bash. Type "help" to list commands.`,
    },
  ]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    if (cmd === "exit") {
      onClose();
      return;
    }

    let response = `Command not found: ${cmd}. Type "help".`;

    if (cmd === "help") {
      response =
        "Available commands: help, whoami, skills, projects, contact, clear, exit";
    } else if (cmd === "whoami") {
      response = `${PROFILE.fullName} — Python Backend Developer & Vibe Coder (${PROFILE.domain})`;
    } else if (cmd === "skills") {
      response = SKILLS.map((s) => s.name).join(" · ");
    } else if (cmd === "projects") {
      response = PROJECTS.map(
        (p, i) => `${i + 1}. ${p.title}${p.liveUrl ? ` (${p.liveUrl})` : ""}`
      ).join("\n");
    } else if (cmd === "contact") {
      response = `Telegram: ${PROFILE.telegramHandle}\nEmail: ${PROFILE.email}\nInstagram: ${PROFILE.instagramHandle}`;
    }

    setLogs((prev) => [
      ...prev,
      { type: "cmd", text: `$ ${raw}` },
      { type: "out", text: response },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b] font-mono shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs text-zinc-300">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-blue-400" />
            <span>{PROFILE.domain} — bash</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="h-72 overflow-y-auto p-4 text-xs leading-relaxed">
          {logs.map((line, i) => (
            <div
              key={i}
              className={`whitespace-pre-wrap ${
                line.type === "cmd" ? "mt-2 text-blue-400" : "text-zinc-300"
              }`}
            >
              {line.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs"
        >
          <span className="text-blue-400">$</span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help"
            className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
