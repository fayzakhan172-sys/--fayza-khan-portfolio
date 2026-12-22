"use client";

import { useState, useEffect } from "react";
import { Download, Menu, Terminal, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface NavbarProps {
  onOpenTerminal: () => void;
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "P-23 Journey", href: "#sheryians" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenTerminal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "glass-strong shadow-glow"
              : "glass border-white/10"
          }`}
        >
          {/* Brand */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 font-display text-sm font-bold text-white shadow-glow-cyan transition-transform group-hover:scale-105">
              FK
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-semibold tracking-wide text-white">
                Fayza Khan
              </p>
              <p className="font-mono text-[10px] text-cyan-300/80">
                Data &amp; GenAI
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/20 hover:shadow-glow-cyan"
              title="Open Interactive Terminal (Ctrl + `)"
            >
              <Terminal className="h-3.5 w-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Terminal</span>
            </button>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Fayza-Khan-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl glass-strong p-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Fayza-Khan-Resume.pdf"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
