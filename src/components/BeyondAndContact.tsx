"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";
import { BEYOND_WORK, PERSONAL_INFO } from "@/data/portfolio";
import { extractApiError, getApiUrl } from "@/lib/api-client";
import SectionHeader from "./SectionHeader";

interface BeyondAndContactProps {
  onOpenTerminal: () => void;
  resumeUrl?: string;
}

export default function BeyondAndContact({
  onOpenTerminal,
  resumeUrl = PERSONAL_INFO.resumeUrl,
}: BeyondAndContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "sending" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: "sending" });

    try {
      const res = await fetch(getApiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        detail?: string;
      };

      if (!res.ok) {
        setStatus({
          type: "error",
          text: extractApiError(data, "Please check your inputs and try again."),
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message ?? "Message received!",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. You can email fayzakhan172@gmail.com directly.",
      });
    }
  };

  return (
    <>
      {/* BEYOND THE DATA */}
      <section id="beyond" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Personal Mindset"
            title="Beyond the Data"
            subtitle="Curiosity, adaptability, and continuous growth—what drives my work beyond dashboards and models."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BEYOND_WORK.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-3xl glass p-6 border border-white/10 transition hover:border-purple-400/45 hover:shadow-glow"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Let's Connect"
            subtitle="Open to Data Analyst, Junior Data Scientist, Business Analytics, and GenAI opportunities."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl glass p-6 sm:p-8 space-y-5">
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-cyan-400/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="truncate text-sm font-medium text-white">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-blue-400/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="truncate text-sm font-medium text-white">
                      linkedin.com/in/fayza-khan-b44b3b360
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-purple-400/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="truncate text-sm font-medium text-white">
                      github.com/fayzakhan172-sys
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-cyan-400/25 bg-cyan-500/10 p-4 text-xs leading-relaxed text-cyan-100">
                  Recruiters can also access full contact details inside the ATS Resume PDF.
                  <div className="mt-3">
                    <a
                      href={resumeUrl}
                      download="Fayza-Khan-Resume.pdf"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2 font-semibold text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Resume PDF
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-3xl glass p-6 sm:p-8 space-y-4"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Send a Message
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Data Analyst Opportunity / Collaboration"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message for Fayza..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                />
              </div>

              {status.type === "success" && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {status.text}
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                      subject || "Portfolio Inquiry"
                    )}`}
                    className="underline font-semibold"
                  >
                    Open Email App
                  </a>
                </div>
              )}

              {status.type === "error" && (
                <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                  {status.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status.type === "sending"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status.type === "sending" ? "Sending..." : "Send Message"}
                </button>

                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:underline"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Or run `contact` in Terminal
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center">
        <div className="mx-auto max-w-7xl px-4 space-y-2">
          <p className="font-display text-sm font-semibold text-gradient">
            {PERSONAL_INFO.identityTagline}
          </p>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name} &bull; Bhopal, Madhya Pradesh, India
          </p>
        </div>
      </footer>
    </>
  );
}
