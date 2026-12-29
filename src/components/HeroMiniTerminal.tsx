"use client";

import { useEffect, useState } from "react";
import { Maximize2, Terminal } from "lucide-react";

interface HeroMiniTerminalProps {
  onExpand: () => void;
  experienceCount: number;
  certificateCount: number;
}

const PRESET_TABS = [
  {
    cmd: "whoami",
    lines: [
      "name      : Fayza Khan",
      "role      : Data Analyst | Data Science Enthusiast | GenAI Explorer",
      "location  : Bhopal, Madhya Pradesh, India",
      "journey   : Commerce & Ops -> Data Analytics, ML & GenAI",
    ],
  },
  {
    cmd: "skills --top",
    lines: [
      "analytics : Python, SQL, Pandas, NumPy, EDA, Power BI, Excel",
      "ml_dl     : Scikit-learn, ANN, CNN, LSTM, TF-IDF, NLP",
      "genai     : LangChain, LangGraph, RAG, LLMs, AI Agents, Groq API",
      "backend   : FastAPI, REST APIs, Streamlit, Git & GitHub",
    ],
  },
  {
    cmd: "experience --count",
    lines: [
      "1. Sriyaan Technologies Pvt. Ltd. — Data Analyst Intern (May–Oct 2026)",
      "2. TechnoTask Business Solutions — Customer/Supplier Support (2022–2024)",
      "3. Ecom Birds — E-commerce Operations (Nov 2024–Sep 2025)",
      "4. GG E-commerce LLC — Customer Support & Ops (Nov 2025–Jan 2026)",
    ],
  },
];

export default function HeroMiniTerminal({
  onExpand,
  experienceCount,
  certificateCount,
}: HeroMiniTerminalProps) {
  const [tabIdx, setTabIdx] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  const current = PRESET_TABS[tabIdx];
  const fullText = current.lines.join("\n");

  useEffect(() => {
    setVisibleChars(0);
    const timer = setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= fullText.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 3;
      });
    }, 18);

    return () => clearInterval(timer);
  }, [tabIdx, fullText]);

  return (
    <div className="mt-10 rounded-2xl glass-strong border border-cyan-400/30 shadow-glow overflow-hidden">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300">
            <Terminal className="h-3.5 w-3.5" />
            fayza@genai-lab:~$ {current.cmd}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {PRESET_TABS.map((tab, idx) => (
            <button
              key={tab.cmd}
              type="button"
              onClick={() => setTabIdx(idx)}
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition ${
                tabIdx === idx
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab.cmd}
            </button>
          ))}
          <button
            type="button"
            onClick={onExpand}
            className="ml-1 inline-flex items-center gap-1 rounded-md bg-purple-500/20 border border-purple-400/35 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-purple-200 transition hover:bg-purple-500/35"
          >
            <Maximize2 className="h-3 w-3" />
            Full CLI
          </button>
        </div>
      </div>

      {/* Live Output */}
      <div className="grid gap-4 p-4 sm:grid-cols-12 items-center">
        <pre className="sm:col-span-8 min-h-[82px] whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-200">
          {fullText.slice(0, visibleChars)}
          <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-cyan-400 animate-pulse ml-0.5" />
        </pre>

        {/* Verified Impact Strip */}
        <div className="sm:col-span-4 grid grid-cols-2 gap-2 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-4">
          <div className="rounded-xl bg-white/[0.04] px-3 py-2">
            <p className="font-display text-base font-bold text-cyan-300">~1M+</p>
            <p className="text-[10px] text-slate-400">Rows Cleaned</p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-3 py-2">
            <p className="font-display text-base font-bold text-purple-300">
              {experienceCount}
            </p>
            <p className="text-[10px] text-slate-400">Verified Roles</p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-3 py-2">
            <p className="font-display text-base font-bold text-blue-300">
              {certificateCount}
            </p>
            <p className="text-[10px] text-slate-400">Credentials</p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-3 py-2">
            <p className="font-display text-base font-bold text-emerald-300">10 Mo</p>
            <p className="text-[10px] text-slate-400">P-23 Data Science</p>
          </div>
        </div>
      </div>
    </div>
  );
}
