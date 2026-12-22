"use client";

import { motion } from "framer-motion";
import { Brain, Briefcase, Compass, GraduationCap, Lightbulb } from "lucide-react";
import { EDUCATION, PERSONAL_INFO } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

const HIGHLIGHT_ICONS = [Brain, Briefcase, Compass, Lightbulb];

export default function AboutAndEducation() {
  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="About Me"
            title={PERSONAL_INFO.identityTagline}
            subtitle="Blending academic foundations in commerce and finance with hands-on operations, data analytics, machine learning, and generative AI."
          />

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 rounded-3xl glass p-6 sm:p-8 space-y-4"
            >
              {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-slate-300"
                >
                  {para}
                </p>
              ))}
              <div className="pt-2 flex flex-wrap gap-2">
                {[
                  "Commerce & Finance Roots",
                  "International Operations",
                  "~1M-Row Data Processing",
                  "GenAI & LangGraph Explorer",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="lg:col-span-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {PERSONAL_INFO.aboutHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="rounded-2xl glass p-5 transition hover:border-cyan-400/40 hover:shadow-glow-cyan"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/25 to-cyan-500/25 border border-cyan-400/30 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">
                          {item.label}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION TIMELINE SECTION */}
      <section id="education" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Education"
            title="Academic Foundation"
            subtitle="Progressive academic path connecting Computer Applications, Business Management, HRM, and Banking & Finance."
          />

          <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:via-blue-500 before:to-cyan-400">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="relative rounded-3xl glass p-6 sm:p-8 transition hover:border-purple-400/40 hover:shadow-glow"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[22px] sm:-left-[32px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-300 bg-void shadow-glow-cyan">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
                      <GraduationCap className="h-4 w-4" />
                      {edu.period}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    {edu.specialization && (
                      <p className="text-sm font-medium text-purple-300">
                        {edu.specialization}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-slate-300">
                      {edu.institution} &bull; {edu.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {edu.photos && edu.photos.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-white/10">
                    <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                      MBA Cohort Moments — Bansal Institute
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {edu.photos.map((photo, pIdx) => (
                        <a
                          key={photo}
                          href="#sheryians"
                          className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10"
                        >
                          <img
                            src={photo}
                            alt={`Bansal Institute MBA cohort memory ${pIdx + 1}`}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
