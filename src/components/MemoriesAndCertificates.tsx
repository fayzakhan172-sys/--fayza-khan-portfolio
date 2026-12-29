"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Expand, ExternalLink, Heart, Users, X } from "lucide-react";
import {
  CERTIFICATES,
  CertificateItem,
  GALLERY_PHOTOS,
  GalleryPhoto,
  SHERYIANS_JOURNEY,
} from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import SpotlightCard from "./SpotlightCard";

interface MemoriesAndCertificatesProps {
  certificates?: CertificateItem[];
}

export default function MemoriesAndCertificates({
  certificates = CERTIFICATES,
}: MemoriesAndCertificatesProps) {
  const [galleryFilter, setGalleryFilter] = useState<
    "All" | "Sheryians P-23" | "MBA — Bansal Institute"
  >("All");
  const [expandedPhoto, setExpandedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const visiblePhotos =
    galleryFilter === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.group === galleryFilter);

  return (
    <>
      {/* SHERYIANS P-23 JOURNEY & MEMORIES GALLERY */}
      <section id="sheryians" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sheryians Coding School • P-23 Batch"
            title={SHERYIANS_JOURNEY.heading}
            subtitle={`${SHERYIANS_JOURNEY.institute} (${SHERYIANS_JOURNEY.domain}) • ${SHERYIANS_JOURNEY.duration}`}
          />

          {/* Story & Concepts Card */}
          <div className="grid gap-6 lg:grid-cols-12 mb-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              className="lg:col-span-7 rounded-3xl glass p-6 sm:p-8 space-y-4"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-xs text-purple-200">
                <Users className="h-3.5 w-3.5" />
                {SHERYIANS_JOURNEY.batch} &bull; Data Science Domain
              </div>
              <ul className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-300">
                {SHERYIANS_JOURNEY.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.08 }}
              className="lg:col-span-5 rounded-3xl glass p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-white">
                Core Technical Concepts Mastered
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                10 months of structured hands-on learning, mentorship, and celebration.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SHERYIANS_JOURNEY.conceptsLearned.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Batchmates & Memories Gallery */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Heart className="h-3.5 w-3.5 text-purple-400" />
                Authentic Cohort Memories
              </div>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                {SHERYIANS_JOURNEY.subheading}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Sheryians P-23", "MBA — Bansal Institute"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGalleryFilter(tab)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                      galleryFilter === tab
                        ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-glow"
                        : "glass text-slate-300 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setExpandedPhoto(photo)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group text-left overflow-hidden rounded-3xl glass border border-white/10 transition hover:border-cyan-400/50 hover:shadow-glow"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-surface">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                    {photo.group}
                  </span>
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-mono text-[11px] text-purple-300">{photo.tag}</p>
                  <h4 className="mt-1 font-display text-base font-bold text-white">
                    {photo.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATES & ACHIEVEMENTS GALLERY */}
      <section id="certificates" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Certificates & Achievements"
            title="Verified Credentials"
            subtitle="Official course completion and paid internship experience certificates—click any credential to inspect or download."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <SpotlightCard className="h-full rounded-3xl glass border border-white/10 transition hover:border-purple-400/50 hover:shadow-glow">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-slate-900">
                    {cert.fileType === "image" ? (
                      <img
                        src={cert.fileUrl}
                        alt={cert.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <iframe
                        src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                        title={cert.title}
                        className="h-full w-full bg-white pointer-events-none"
                      />
                    )}
                    <span className="absolute top-3 right-3 rounded-full border border-emerald-400/40 bg-emerald-950/80 px-3 py-1 font-mono text-[10px] text-emerald-200 backdrop-blur-md">
                      {cert.verifiedNote}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                      <Award className="h-4 w-4" />
                      {cert.organization}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                      {cert.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-purple-400" />
                    {cert.completionDate}
                  </span>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
                    >
                      View Certificate
                    </button>
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200 hover:text-white"
                      aria-label={`Open ${cert.title} in new tab`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      {expandedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setExpandedPhoto(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl glass-strong shadow-glow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black">
              <img
                src={expandedPhoto.src}
                alt={expandedPhoto.title}
                className="max-h-[72vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setExpandedPhoto(null)}
                aria-label="Close photo"
                className="absolute top-3 right-3 rounded-full bg-black/70 p-2 text-white hover:bg-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-mono text-xs text-cyan-300">
                {expandedPhoto.group} &bull; {expandedPhoto.tag}
              </span>
              <h4 className="mt-1 font-display text-xl font-bold text-white">
                {expandedPhoto.title}
              </h4>
              <p className="mt-1 text-sm text-slate-300">{expandedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl glass-strong p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-cyan-300">{activeCert.organization}</p>
                <h4 className="font-display text-base sm:text-lg font-bold text-white">
                  {activeCert.title}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-cyan-500/20 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-500/30"
                >
                  Open Original
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="rounded-xl bg-white/10 p-2 text-slate-200 hover:text-white"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {activeCert.fileType === "image" ? (
              <div className="flex-1 overflow-auto rounded-2xl bg-black/40 p-2 flex items-center justify-center">
                <img
                  src={activeCert.fileUrl}
                  alt={activeCert.title}
                  className="max-h-full w-auto rounded-xl object-contain"
                />
              </div>
            ) : (
              <iframe
                src={activeCert.fileUrl}
                title={activeCert.title}
                className="flex-1 w-full rounded-2xl border border-white/10 bg-white"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
