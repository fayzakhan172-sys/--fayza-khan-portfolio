"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Minimize2, Sparkles, Terminal as TerminalIcon, X } from "lucide-react";
import {
  CERTIFICATES,
  CertificateItem,
  EDUCATION,
  EXPERIENCES,
  ExperienceItem,
  PERSONAL_INFO,
  PROJECTS,
  SHERYIANS_JOURNEY,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { extractApiError, getApiUrl } from "@/lib/api-client";

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  experiences?: ExperienceItem[];
  certificates?: CertificateItem[];
  resumeUrl?: string;
}

interface TerminalLine {
  id: number;
  kind: "input" | "output" | "accent" | "error";
  text: string;
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "experience",
  "skills",
  "projects",
  "education",
  "p23",
  "certs",
  "contact",
  "resume",
];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: "accent",
    text: "FAYZA KHAN // INTERACTIVE PORTFOLIO SHELL v2.0",
  },
  {
    id: 2,
    kind: "output",
    text: "Type 'help' for commands, 'ask <question>' for AI Q&A, or click a shortcut chip below.",
  },
];

export default function TerminalOverlay({
  isOpen,
  onClose,
  experiences = EXPERIENCES,
  certificates = CERTIFICATES,
  resumeUrl = PERSONAL_INFO.resumeUrl,
}: TerminalOverlayProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [busy, setBusy] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, "id">[]) => {
    setLines((prev) => {
      let nextId = (prev[prev.length - 1]?.id ?? 0) + 1;
      return [...prev, ...newLines.map((l) => ({ ...l, id: nextId++ }))];
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const runCommand = async (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInput("");

    appendLines([{ kind: "input", text: `fayza@genai-lab:~$ ${trimmed}` }]);

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ");

    if (cmd === "clear" || cmd === "cls") {
      setLines(INITIAL_LINES);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      onClose();
      return;
    }

    if (cmd === "help") {
      appendLines([
        {
          kind: "accent",
          text: [
            "Available Commands:",
            "  whoami          Profile summary & objective",
            "  about           Commerce + Ops -> Data & GenAI story",
            "  education       B.Com & MBA timeline",
            "  experience      4 separate company roles",
            "  skills          Technical stack across 6 domains",
            "  projects        Analytics, ML, NLP & Python projects",
            "  p23             Sheryians Coding School P-23 journey",
            "  certs           Verified certificates",
            "  contact         Email, LinkedIn, GitHub & location",
            "  resume          Download ATS Resume PDF",
            "  goto <section>  Scroll page (about|education|experience|skills|projects|sheryians|certificates|contact)",
            "  ask <question>  Ask Fayza AI assistant",
            "  clear           Clear terminal screen",
          ].join("\n"),
        },
      ]);
      return;
    }

    if (cmd === "whoami") {
      appendLines([
        {
          kind: "output",
          text: [
            `Name      : ${PERSONAL_INFO.name}`,
            `Role      : ${PERSONAL_INFO.title}`,
            `Location  : ${PERSONAL_INFO.location}`,
            `Objective : ${PERSONAL_INFO.objective}`,
            `Journey   : ${PERSONAL_INFO.identityTagline}`,
          ].join("\n"),
        },
      ]);
      return;
    }

    if (cmd === "about") {
      appendLines([
        {
          kind: "output",
          text: PERSONAL_INFO.aboutParagraphs.join("\n\n"),
        },
      ]);
      return;
    }

    if (cmd === "education") {
      appendLines([
        {
          kind: "output",
          text: EDUCATION.map(
            (ed) =>
              `[${ed.period}] ${ed.degree}${ed.specialization ? ` — ${ed.specialization}` : ""}\n  ${ed.institution}, ${ed.location}`
          ).join("\n\n"),
        },
      ]);
      return;
    }

    if (cmd === "experience" || cmd === "exp") {
      appendLines([
        {
          kind: "output",
          text: experiences.map(
            (e, i) =>
              `${i + 1}. ${e.company}\n   Role   : ${e.role}${e.period ? `\n   Period : ${e.period}` : ""}\n   Focus  : ${e.skillsHighlighted.join(", ")}`
          ).join("\n\n"),
        },
      ]);
      return;
    }

    if (cmd === "skills") {
      appendLines([
        {
          kind: "output",
          text: SKILL_CATEGORIES.map(
            (cat) => `• ${cat.title}:\n  ${cat.skills.join(" | ")}`
          ).join("\n\n"),
        },
      ]);
      return;
    }

    if (cmd === "projects") {
      appendLines([
        {
          kind: "output",
          text: PROJECTS.map(
            (p, idx) =>
              `${idx + 1}. ${p.title} [${p.categories.join(", ")}]\n   Stack : ${p.technologies.join(", ")}\n   Result: ${p.results}`
          ).join("\n\n"),
        },
      ]);
      return;
    }

    if (cmd === "p23" || cmd === "sheryians") {
      appendLines([
        {
          kind: "accent",
          text: `${SHERYIANS_JOURNEY.heading}\n${SHERYIANS_JOURNEY.institute} • ${SHERYIANS_JOURNEY.batch} (${SHERYIANS_JOURNEY.duration})`,
        },
        {
          kind: "output",
          text: SHERYIANS_JOURNEY.highlights.map((h) => `• ${h}`).join("\n"),
        },
      ]);
      return;
    }

    if (cmd === "certs" || cmd === "certificates") {
      appendLines([
        {
          kind: "output",
          text: certificates.map(
            (c, i) => `${i + 1}. ${c.title}\n   Org : ${c.organization} | Date: ${c.completionDate}`
          ).join("\n\n"),
        },
      ]);
      return;
    }

    if (cmd === "contact") {
      appendLines([
        {
          kind: "output",
          text: [
            `Email    : ${PERSONAL_INFO.email}`,
            `LinkedIn : ${PERSONAL_INFO.linkedin}`,
            `GitHub   : ${PERSONAL_INFO.github}`,
            `Location : ${PERSONAL_INFO.location}`,
            `Note     : Phone number is kept private on web; available inside the Resume PDF.`,
          ].join("\n"),
        },
      ]);
      return;
    }

    if (cmd === "resume") {
      const a = document.createElement("a");
      a.href = resumeUrl;
      a.download = "Fayza-Khan-Resume.pdf";
      a.click();
      appendLines([
        {
          kind: "accent",
          text: "Downloading Fayza-Khan-Resume.pdf ...",
        },
      ]);
      return;
    }

    if (cmd === "goto" || cmd === "cd") {
      const target = arg.replace(/^#/, "").trim();
      if (!target) {
        appendLines([{ kind: "error", text: "Usage: goto <section> (e.g. goto projects)" }]);
        return;
      }
      scrollToSection(target);
      appendLines([{ kind: "accent", text: `Navigated viewport to #${target}` }]);
      return;
    }

    if (cmd === "ask") {
      if (!arg) {
        appendLines([{ kind: "error", text: "Usage: ask <your question about Fayza>" }]);
        return;
      }
      setBusy(true);
      try {
        const res = await fetch(getApiUrl("/api/ask-fayza"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: arg }),
        });
        const data = (await res.json()) as {
          answer?: string;
          error?: string;
          detail?: string;
        };
        appendLines([
          {
            kind: res.ok ? "accent" : "error",
            text: data.answer ?? extractApiError(data, "No response received."),
          },
        ]);
      } catch {
        appendLines([{ kind: "error", text: "Network error reaching Ask Fayza service." }]);
      } finally {
        setBusy(false);
      }
      return;
    }

    appendLines([
      {
        kind: "error",
        text: `Command not found: '${cmd}'. Type 'help' to see valid commands or 'ask ${trimmed}' to ask Fayza AI.`,
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = QUICK_COMMANDS.find((c) => c.startsWith(input.toLowerCase().trim()));
      if (match) setInput(match);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#070916]/95 shadow-glow"
          >
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close terminal"
                    className="h-3 w-3 rounded-full bg-rose-500/90 hover:bg-rose-400"
                  />
                  <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{PERSONAL_INFO.shortHandle}:~ (Hybrid 3D Terminal)</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-purple-400/30 bg-purple-500/10 px-2 py-0.5 font-mono text-[10px] text-purple-200">
                  <Sparkles className="h-3 w-3" /> Tab to autocomplete
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Minimize terminal"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quick Command Bar */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-white/[0.02] px-4 py-2">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/15"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output */}
            <div
              className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-sm leading-relaxed space-y-3"
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words font-mono ${
                    line.kind === "input"
                      ? "text-purple-300 font-semibold"
                      : line.kind === "accent"
                      ? "text-cyan-300"
                      : line.kind === "error"
                      ? "text-rose-400"
                      : "text-slate-200"
                  }`}
                >
                  {line.text}
                </pre>
              ))}
              {busy && (
                <p className="font-mono text-xs text-cyan-300 animate-pulse">
                  Querying Ask Fayza assistant...
                </p>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Prompt Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-black/40 px-4 py-3"
            >
              <span className="font-mono text-xs sm:text-sm font-semibold text-emerald-400 shrink-0">
                fayza@genai-lab:~$
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (e.g., help, experience, ask What are her SQL skills?)"
                className="flex-1 bg-transparent font-mono text-xs sm:text-sm text-white outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/20 px-2.5 py-1 font-mono text-xs text-cyan-200 hover:bg-cyan-500/30"
              >
                Run <CornerDownLeft className="h-3 w-3" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
