"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCES, ExperienceItem } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import SpotlightCard from "./SpotlightCard";

interface ExperienceSectionProps {
  experiences?: ExperienceItem[];
}

export default function ExperienceSection({
  experiences = EXPERIENCES,
}: ExperienceSectionProps) {
  const [certPreview, setCertPreview] = useState<{ url: string; title: string } | null>(null);

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Career Journey Across 4 Organizations"
          subtitle="Each organization is presented individually—from customer & supplier support and international e-commerce operations to hands-on Data Analytics."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="transition duration-300 hover:-translate-y-1"
            >
              <SpotlightCard className="h-full rounded-3xl glass p-6 sm:p-7 hover:border-cyan-400/40 hover:shadow-glow">
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/25 via-blue-500/20 to-cyan-500/25 border border-white/15 text-cyan-300">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-semibold text-cyan-300">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  {exp.badge && (
                    <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-[11px] text-purple-200">
                      {exp.badge}
                    </span>
                  )}
                </div>

                {/* Metadata */}
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-400">
                  {exp.period && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                  )}
                  {exp.location && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1">
                      <MapPin className="h-3.5 w-3.5 text-purple-400" />
                      {exp.location}
                    </span>
                  )}
                  {exp.periodNote && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-1 text-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {exp.periodNote}
                    </span>
                  )}
                </div>

                {/* Responsibilities */}
                <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer tags + Certificate button */}
              <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {exp.skillsHighlighted.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {(exp.certificateUrl || exp.secondaryCertificateUrl) && (
                  <div className="flex flex-wrap gap-2">
                    {exp.certificateUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setCertPreview({
                            url: exp.certificateUrl!,
                            title: `${exp.company} — ${exp.certificateLabel ?? "Certificate"}`,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                      >
                        <Award className="h-4 w-4" />
                        {exp.certificateLabel ?? "View Certificate"}
                      </button>
                    )}
                    {exp.secondaryCertificateUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setCertPreview({
                            url: exp.secondaryCertificateUrl!,
                            title: `${exp.company} — ${exp.secondaryCertificateLabel ?? "Letter"}`,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/15 px-4 py-2 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25"
                      >
                        <Award className="h-4 w-4" />
                        {exp.secondaryCertificateLabel ?? "View Document"}
                      </button>
                    )}
                  </div>
                )}
              </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Inline Experience Certificate PDF Modal */}
      {certPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setCertPreview(null)}
        >
          <div
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl glass-strong p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-display text-sm font-semibold text-white">
                {certPreview.title}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={certPreview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-500/30"
                >
                  Open PDF
                </a>
                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20"
                >
                  Close
                </button>
              </div>
            </div>
            <iframe
              src={certPreview.url}
              title={certPreview.title}
              className="w-full flex-1 rounded-xl border border-white/10 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
