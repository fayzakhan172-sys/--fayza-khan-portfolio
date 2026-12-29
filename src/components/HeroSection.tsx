"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import HeroMiniTerminal from "./HeroMiniTerminal";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-void to-cyan-950/25" />
  ),
});

interface HeroSectionProps {
  onOpenTerminal: () => void;
  experienceCount: number;
  certificateCount: number;
  resumeUrl?: string;
}

const FLOATING_BADGES = [
  { label: "Python", pos: "top-3 -left-4 sm:-left-8", delay: 0, color: "border-cyan-400/40 text-cyan-200" },
  { label: "Power BI", pos: "top-16 -right-4 sm:-right-8", delay: 0.4, color: "border-purple-400/40 text-purple-200" },
  { label: "SQL & EDA", pos: "bottom-24 -left-4 sm:-left-10", delay: 0.8, color: "border-blue-400/40 text-blue-200" },
  { label: "GenAI / RAG", pos: "bottom-8 -right-4 sm:-right-8", delay: 1.2, color: "border-emerald-400/40 text-emerald-200" },
];

export default function HeroSection({
  onOpenTerminal,
  experienceCount,
  certificateCount,
  resumeUrl = PERSONAL_INFO.resumeUrl,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Interactive 3D Three.js Globe & Particle Field */}
      <div className="absolute inset-0 z-0 opacity-85">
        <HeroScene3D />
      </div>

      {/* Soft radial gradient scrim for readable foreground */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-void/40 via-void/30 to-void" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/10 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span className="font-mono text-xs text-purple-200">
                {PERSONAL_INFO.title}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Hi, I&apos;m{" "}
                <span className="text-gradient">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="font-display text-lg sm:text-xl font-medium text-cyan-200/90">
                Turning Business Data, Analytics &amp; Generative AI into Actionable Decisions
              </p>
            </div>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
              {PERSONAL_INFO.objective}
            </p>

            {/* Location & Identity Pill */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-xl glass px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl glass px-3 py-1.5 font-mono text-purple-200">
                MBA &apos;26 • B.Com &apos;24 • Data Science P-23
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={resumeUrl}
                download="Fayza-Khan-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/10"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 text-cyan-300" />
              </a>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-3 font-mono text-xs sm:text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20 hover:shadow-glow-cyan"
              >
                <Terminal className="h-4 w-4 text-cyan-300" />
                &gt;_ Launch Terminal
              </button>
            </div>

            {/* Social Links & Terminal Prompt Hint */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-purple-400/50 hover:text-white"
              >
                <Github className="h-4 w-4 text-purple-300" />
                GitHub
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="font-mono text-xs text-slate-400 hover:text-cyan-300 transition"
              >
                Tip: press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-cyan-300">Ctrl + `</kbd> for CLI mode
              </button>
            </div>
          </motion.div>

          {/* Right 3D Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 sm:w-80 md:w-[350px] [perspective:1100px]">
              {/* Glow aura */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-purple-600/35 via-blue-500/25 to-cyan-400/35 blur-2xl" />

              {/* 3D Glass Card */}
              <motion.div
                whileHover={{ rotateY: 6, rotateX: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="relative rounded-[2rem] glass-strong p-3.5 shadow-glow"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.45rem] border border-white/15 bg-surface">
                  <img
                    src={PERSONAL_INFO.portraitUrl}
                    alt="Fayza Khan — Data Analyst and GenAI Explorer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/95 via-void/60 to-transparent p-4">
                    <p className="font-display text-base font-bold text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="font-mono text-[11px] text-cyan-300">
                      Data Analyst &bull; Data Science &bull; GenAI
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Technology Badges */}
              {FLOATING_BADGES.map((badge) => (
                <motion.div
                  key={badge.label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: badge.delay,
                  }}
                  className={`absolute ${badge.pos} z-20 rounded-xl glass-strong border ${badge.color} px-3 py-1.5 font-mono text-xs font-semibold shadow-lg`}
                >
                  {badge.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Always-Visible Hybrid Terminal & Verified Impact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
        >
          <HeroMiniTerminal
            onExpand={onOpenTerminal}
            experienceCount={experienceCount}
            certificateCount={certificateCount}
          />
        </motion.div>
      </div>
    </section>
  );
}
