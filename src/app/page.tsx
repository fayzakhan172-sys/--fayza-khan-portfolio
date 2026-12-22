"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutAndEducation from "@/components/AboutAndEducation";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsAndProjects from "@/components/SkillsAndProjects";
import MemoriesAndCertificates from "@/components/MemoriesAndCertificates";
import BeyondAndContact from "@/components/BeyondAndContact";
import TerminalOverlay from "@/components/TerminalOverlay";
import AskFayzaWidget from "@/components/AskFayzaWidget";

export default function PortfolioPage() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-cyber-grid bg-[length:48px_48px]">
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      <main>
        <HeroSection onOpenTerminal={() => setTerminalOpen(true)} />
        <AboutAndEducation />
        <ExperienceSection />
        <SkillsAndProjects />
        <MemoriesAndCertificates />
        <BeyondAndContact onOpenTerminal={() => setTerminalOpen(true)} />
      </main>

      <TerminalOverlay
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <AskFayzaWidget />
    </div>
  );
}
