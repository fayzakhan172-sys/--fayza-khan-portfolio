"use client";

import { useEffect, useState } from "react";
import { CertificateItem, ExperienceItem, PERSONAL_INFO } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import HeroSection from "@/components/HeroSection";
import AboutAndEducation from "@/components/AboutAndEducation";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsAndProjects from "@/components/SkillsAndProjects";
import MemoriesAndCertificates from "@/components/MemoriesAndCertificates";
import BeyondAndContact from "@/components/BeyondAndContact";
import TerminalOverlay from "@/components/TerminalOverlay";
import AskFayzaWidget from "@/components/AskFayzaWidget";

interface PortfolioClientProps {
  experiences: ExperienceItem[];
  certificates: CertificateItem[];
  resumeUrl?: string;
}

export default function PortfolioClient({
  experiences,
  certificates,
  resumeUrl = PERSONAL_INFO.resumeUrl,
}: PortfolioClientProps) {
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
      <ScrollProgressBar />
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} resumeUrl={resumeUrl} />

      <main>
        <HeroSection
          onOpenTerminal={() => setTerminalOpen(true)}
          experienceCount={experiences.length}
          certificateCount={certificates.length}
          resumeUrl={resumeUrl}
        />
        <AboutAndEducation />
        <ExperienceSection experiences={experiences} />
        <SkillsAndProjects />
        <MemoriesAndCertificates certificates={certificates} />
        <BeyondAndContact
          onOpenTerminal={() => setTerminalOpen(true)}
          resumeUrl={resumeUrl}
        />
      </main>

      <TerminalOverlay
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        experiences={experiences}
        certificates={certificates}
        resumeUrl={resumeUrl}
      />

      <AskFayzaWidget />
    </div>
  );
}
