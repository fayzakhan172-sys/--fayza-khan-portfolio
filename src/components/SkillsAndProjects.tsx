"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Layers,
  LineChart,
  Sparkles,
  X,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import SpotlightCard from "./SpotlightCard";

const SKILL_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  "data-analytics": Database,
  "data-viz": LineChart,
  "ml-dl": Cpu,
  "genai-nlp": Sparkles,
  "backend-tools": Layers,
};

const ACCENT_RING: Record<string, string> = {
  purple: "border-purple-400/35 hover:border-purple-400/70",
  blue: "border-blue-400/35 hover:border-blue-400/70",
  cyan: "border-cyan-400/35 hover:border-cyan-400/70",
  emerald: "border-emerald-400/35 hover:border-emerald-400/70",
};

export default function SkillsAndProjects() {
  const [selectedSkillCat, setSelectedSkillCat] = useState<string>("all");
  const [selectedProjectCat, setSelectedProjectCat] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleSkillCategories =
    selectedSkillCat === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedSkillCat);

  const filteredProjects =
    selectedProjectCat === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selectedProjectCat));

  return (
    <>
      {/* TECHNICAL SKILLS */}
      <section id="skills" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Technical Stack"
            title="Interactive Skills Matrix"
            subtitle="Organized across Programming, Data Analytics, Visualization, Machine Learning, Generative AI, and Backend Deployment—without arbitrary percentage bars."
          />

          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSkillCat("all")}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                selectedSkillCat === "all"
                  ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-glow"
                  : "glass text-slate-300 hover:text-white"
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSkillCat(cat.id)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                  selectedSkillCat === cat.id
                    ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-glow"
                    : "glass text-slate-300 hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkillCategories.map((cat, idx) => {
              const Icon = SKILL_ICONS[cat.id] ?? Code2;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                >
                  <SpotlightCard
                    className={`h-full rounded-3xl glass p-6 border ${ACCENT_RING[cat.accent]} transition`}
                  >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {cat.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Projects"
            title="Data, ML, NLP & Python Systems"
            subtitle="Interactive 3D project cards documenting problem statements, methodology, technologies, and verified results."
          />

          {/* Category Tabs */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedProjectCat(category)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                  selectedProjectCat === category
                    ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-glow"
                    : "glass text-slate-300 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 [perspective:1200px]">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ rotateX: 3, rotateY: -3, y: -6 }}
                >
                  <SpotlightCard className="h-full rounded-3xl glass p-6 border border-white/10 transition hover:border-cyan-400/50 hover:shadow-glow">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-cyan-400/30 text-cyan-300">
                        <FolderGit2 className="h-5 w-5" />
                      </span>
                      <div className="flex flex-wrap justify-end gap-1">
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] text-purple-200"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      Problem
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {project.problemStatement}
                    </p>

                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-purple-300">
                      Result
                    </p>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-400">
                      {project.results}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/35 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                      >
                        Inspect Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-purple-400/50 hover:text-white"
                      >
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-3xl glass p-8 text-center space-y-3">
              <p className="font-display text-lg font-semibold text-white">
                {selectedProjectCat} Repositories Coming Soon
              </p>
              <p className="text-sm text-slate-400">
                Fayza actively works with {selectedProjectCat} concepts (see Technical Skills &amp; Sheryians P-23 training). Dedicated standalone GitHub case studies for this category will appear here as soon as they are published—no placeholder metrics are invented.
              </p>
              <button
                type="button"
                onClick={() => setSelectedProjectCat("All")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
              >
                View All Documented Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Project Deep-Dive Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl glass-strong p-6 sm:p-8 shadow-glow space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {activeProject.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] text-cyan-200"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="rounded-xl bg-white/10 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <div>
                <p className="font-mono text-xs uppercase text-cyan-300">Problem Statement</p>
                <p className="mt-1 leading-relaxed">{activeProject.problemStatement}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase text-purple-300">My Contribution</p>
                <p className="mt-1 leading-relaxed">{activeProject.contribution}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase text-blue-300">Methodology</p>
                <p className="mt-1 leading-relaxed">{activeProject.methodology}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase text-emerald-300">Results</p>
                <p className="mt-1 leading-relaxed">{activeProject.results}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
              >
                Open GitHub Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
