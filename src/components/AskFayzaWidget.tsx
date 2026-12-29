"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { extractApiError, getApiUrl } from "@/lib/api-client";

interface ChatMessage {
  id: number;
  sender: "user" | "assistant";
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "Summarize Fayza's experience",
  "What projects has she built?",
  "What GenAI & ML skills does she have?",
  "Tell me about Sriyaan Technologies",
];

export default function AskFayzaWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "assistant",
      text: "Hi! I'm Ask Fayza — ask me anything about Fayza Khan's Data Analytics, Data Science, GenAI skills, projects, or experience.",
    },
  ]);

  const ask = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { id: Date.now(), sender: "user", text: clean }]);
    setLoading(true);

    try {
      const res = await fetch(getApiUrl("/api/ask-fayza"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean }),
      });
      const data = (await res.json()) as {
        answer?: string;
        error?: string;
        detail?: string;
      };
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "assistant",
          text: data.answer ?? extractApiError(data, "Unable to answer right now."),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "assistant",
          text: "Could not reach the assistant endpoint. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            className="mb-3 flex h-[430px] w-[330px] sm:w-[370px] flex-col overflow-hidden rounded-2xl glass-strong shadow-glow"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-500/20 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">Ask Fayza</p>
                  <p className="text-[11px] text-cyan-300/80">Portfolio AI Assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask Fayza"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs leading-relaxed">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 ${
                      m.sender === "user"
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                        : "border border-white/10 bg-white/[0.06] text-slate-200"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <p className="text-[11px] text-cyan-300 animate-pulse">Thinking...</p>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-cyan-200 hover:border-cyan-400/50 hover:bg-cyan-500/15"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-black/30 p-2.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Fayza..."
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send question"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:brightness-110 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-gradient-to-r from-purple-600/90 via-blue-600/90 to-cyan-500/90 px-4 py-2.5 text-xs font-semibold text-white shadow-glow backdrop-blur-md transition hover:scale-105"
      >
        <Sparkles className="h-4 w-4 text-cyan-200" />
        Ask Fayza
      </button>
    </div>
  );
}
