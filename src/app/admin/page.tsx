"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  FileText,
  Lock,
  Trash2,
  Upload,
} from "lucide-react";
import { CertificateItem, ExperienceItem } from "@/data/portfolio";
import { extractApiError, getApiUrl } from "@/lib/api-client";

interface AdminStateResponse {
  customExperiences: ExperienceItem[];
  customCertificates: CertificateItem[];
  resumeUpdatedAt: string | null;
  resumeUrl?: string | null;
  passcodeRequired: boolean;
}

export default function AdminManagerPage() {
  const [passcode, setPasscode] = useState("");
  const [passcodeRequired, setPasscodeRequired] = useState(false);
  const [customExperiences, setCustomExperiences] = useState<ExperienceItem[]>([]);
  const [customCertificates, setCustomCertificates] = useState<CertificateItem[]>([]);
  const [resumeUpdatedAt, setResumeUpdatedAt] = useState<string | null>(null);
  const [activeResumeUrl, setActiveResumeUrl] = useState<string>(
    "/resume/Fayza-Khan-Resume.pdf"
  );
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(
    null
  );
  const [busy, setBusy] = useState(false);

  // Resume form
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // Experience form
  const [expCompany, setExpCompany] = useState("");
  const [expRole, setExpRole] = useState("");
  const [expLocation, setExpLocation] = useState("");
  const [expPeriod, setExpPeriod] = useState("");
  const [expBadge, setExpBadge] = useState("");
  const [expResponsibilities, setExpResponsibilities] = useState("");
  const [expSkills, setExpSkills] = useState("");
  const [expCertFile, setExpCertFile] = useState<File | null>(null);

  // Certificate form
  const [certOrg, setCertOrg] = useState("");
  const [certTitle, setCertTitle] = useState("");
  const [certSubtitle, setCertSubtitle] = useState("");
  const [certDate, setCertDate] = useState("");
  const [certNote, setCertNote] = useState("");
  const [certFile, setCertFile] = useState<File | null>(null);

  const loadState = useCallback(async () => {
    try {
      const res = await fetch(getApiUrl("/api/admin"));
      if (!res.ok) return;
      const data = (await res.json()) as AdminStateResponse;
      setCustomExperiences(data.customExperiences ?? []);
      setCustomCertificates(data.customCertificates ?? []);
      setResumeUpdatedAt(data.resumeUpdatedAt ?? null);
      if (data.resumeUrl) setActiveResumeUrl(data.resumeUrl);
      setPasscodeRequired(Boolean(data.passcodeRequired));
    } catch {
      // Ignore initial load error
    }
  }, []);

  useEffect(() => {
    loadState();
  }, [loadState]);

  const authHeaders = (): HeadersInit =>
    passcode ? { "x-admin-passcode": passcode } : {};

  const handleResumeUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!resumeFile) return;
    setBusy(true);
    setToast(null);
    try {
      const fd = new FormData();
      fd.append("action", "upload-resume");
      fd.append("file", resumeFile);

      const res = await fetch(getApiUrl("/api/admin"), {
        method: "POST",
        headers: authHeaders(),
        body: fd,
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        detail?: string;
      };
      if (!res.ok) {
        setToast({ kind: "err", text: extractApiError(data, "Upload failed.") });
      } else {
        setToast({ kind: "ok", text: data.message ?? "Resume updated!" });
        setResumeFile(null);
        await loadState();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleAddExperience = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setToast(null);
    try {
      const fd = new FormData();
      fd.append("action", "add-experience");
      fd.append("company", expCompany);
      fd.append("role", expRole);
      fd.append("location", expLocation);
      fd.append("period", expPeriod);
      fd.append("badge", expBadge);
      fd.append("responsibilities", expResponsibilities);
      fd.append("skills", expSkills);
      if (expCertFile) fd.append("certificate", expCertFile);

      const res = await fetch(getApiUrl("/api/admin"), {
        method: "POST",
        headers: authHeaders(),
        body: fd,
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        detail?: string;
      };
      if (!res.ok) {
        setToast({
          kind: "err",
          text: extractApiError(data, "Could not add experience."),
        });
      } else {
        setToast({ kind: "ok", text: data.message ?? "Experience added!" });
        setExpCompany("");
        setExpRole("");
        setExpLocation("");
        setExpPeriod("");
        setExpBadge("");
        setExpResponsibilities("");
        setExpSkills("");
        setExpCertFile(null);
        await loadState();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleAddCertificate = async (e: FormEvent) => {
    e.preventDefault();
    if (!certFile) return;
    setBusy(true);
    setToast(null);
    try {
      const fd = new FormData();
      fd.append("action", "add-certificate");
      fd.append("organization", certOrg);
      fd.append("title", certTitle);
      fd.append("subtitle", certSubtitle);
      fd.append("completionDate", certDate);
      fd.append("verifiedNote", certNote);
      fd.append("file", certFile);

      const res = await fetch(getApiUrl("/api/admin"), {
        method: "POST",
        headers: authHeaders(),
        body: fd,
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        detail?: string;
      };
      if (!res.ok) {
        setToast({
          kind: "err",
          text: extractApiError(data, "Could not add certificate."),
        });
      } else {
        setToast({ kind: "ok", text: data.message ?? "Certificate uploaded!" });
        setCertOrg("");
        setCertTitle("");
        setCertSubtitle("");
        setCertDate("");
        setCertNote("");
        setCertFile(null);
        await loadState();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (kind: "experience" | "certificate", id: string) => {
    setBusy(true);
    setToast(null);
    try {
      const res = await fetch(getApiUrl("/api/admin"), {
        method: "DELETE",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ kind, id }),
      });
      if (res.ok) {
        setToast({ kind: "ok", text: "Removed custom entry." });
        await loadState();
      } else {
        const data = (await res.json()) as { error?: string; detail?: string };
        setToast({
          kind: "err",
          text: extractApiError(data, "Could not remove item."),
        });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-grid bg-[length:48px_48px] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-strong p-5">
          <div>
            <p className="font-mono text-xs text-cyan-300">
              FAYZA KHAN // PORTFOLIO MANAGER
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Update Resume, Experience &amp; Certificates
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Changes made here save locally and appear immediately on your live portfolio.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow-glow hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            View Live Portfolio
          </Link>
        </div>

        {/* Optional Passcode */}
        {passcodeRequired && (
          <div className="rounded-2xl glass p-4 flex flex-wrap items-center gap-3 border border-purple-400/35">
            <Lock className="h-4 w-4 text-purple-300" />
            <label className="text-xs font-medium text-slate-200">
              Admin Passcode:
            </label>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter ADMIN_PASSCODE"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
            />
          </div>
        )}

        {/* Toast Feedback */}
        {toast && (
          <div
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm ${
              toast.kind === "ok"
                ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                : "border border-rose-400/40 bg-rose-500/15 text-rose-200"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* 1. Update Resume PDF */}
        <form
          onSubmit={handleResumeUpload}
          className="rounded-3xl glass p-6 sm:p-7 space-y-4 border border-cyan-400/25"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  1. Update ATS Resume PDF
                </h2>
                <p className="text-xs text-slate-400">
                  {resumeUpdatedAt
                    ? `Last manually updated: ${new Date(resumeUpdatedAt).toLocaleString()}`
                    : "Replaces the downloadable PDF used across the Hero, Navbar, and Contact sections."}
                </p>
              </div>
            </div>

            <a
              href={activeResumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-cyan-200 hover:bg-white/10"
            >
              Preview Current Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
              className="text-xs text-slate-300 file:mr-3 file:rounded-xl file:border-0 file:bg-cyan-500/20 file:px-4 file:py-2 file:font-semibold file:text-cyan-200 hover:file:bg-cyan-500/30"
            />
            <button
              type="submit"
              disabled={!resumeFile || busy}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload New Resume
            </button>
          </div>
        </form>

        {/* 2. Add New Experience */}
        <form
          onSubmit={handleAddExperience}
          className="rounded-3xl glass p-6 sm:p-7 space-y-4 border border-purple-400/25"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
              <Briefcase className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                2. Add Relevant Experience (Separate Company Card)
              </h2>
              <p className="text-xs text-slate-400">
                Adds a new card in Professional Experience and optionally links its experience letter to Certificates.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              value={expCompany}
              onChange={(e) => setExpCompany(e.target.value)}
              placeholder="Company Name *"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              required
              value={expRole}
              onChange={(e) => setExpRole(e.target.value)}
              placeholder="Job Title / Role *"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              value={expPeriod}
              onChange={(e) => setExpPeriod(e.target.value)}
              placeholder="Dates (e.g., Jan 2027 – Present)"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              value={expLocation}
              onChange={(e) => setExpLocation(e.target.value)}
              placeholder="Location (e.g., Remote / Bhopal)"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              value={expBadge}
              onChange={(e) => setExpBadge(e.target.value)}
              placeholder="Badge (e.g., Data Analytics / GenAI)"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              value={expSkills}
              onChange={(e) => setExpSkills(e.target.value)}
              placeholder="Skills (comma-separated: Python, SQL, Power BI)"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>

          <textarea
            required
            rows={4}
            value={expResponsibilities}
            onChange={(e) => setExpResponsibilities(e.target.value)}
            placeholder="Responsibilities (one bullet point per line) *"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-300">
              <span className="mr-2 text-slate-400">Optional Experience Letter (PDF/Image):</span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={(e) => setExpCertFile(e.target.files?.[0] ?? null)}
                className="text-xs text-slate-300 file:mr-2 file:rounded-lg file:border-0 file:bg-purple-500/20 file:px-3 file:py-1.5 file:text-purple-200"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Save Experience Card
            </button>
          </div>
        </form>

        {/* 3. Add Standalone Certificate */}
        <form
          onSubmit={handleAddCertificate}
          className="rounded-3xl glass p-6 sm:p-7 space-y-4 border border-blue-400/25"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                3. Upload Additional Certificate
              </h2>
              <p className="text-xs text-slate-400">
                Upload PDF or image certificates directly into the Certificates &amp; Achievements gallery.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              value={certOrg}
              onChange={(e) => setCertOrg(e.target.value)}
              placeholder="Issuing Organization *"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              required
              value={certTitle}
              onChange={(e) => setCertTitle(e.target.value)}
              placeholder="Certificate Title *"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              value={certSubtitle}
              onChange={(e) => setCertSubtitle(e.target.value)}
              placeholder="Subtitle / Details"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <input
              value={certDate}
              onChange={(e) => setCertDate(e.target.value)}
              placeholder="Completion Date (e.g., 15 Jan 2027)"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              required
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={(e) => setCertFile(e.target.files?.[0] ?? null)}
              className="text-xs text-slate-300 file:mr-2 file:rounded-lg file:border-0 file:bg-blue-500/20 file:px-3 file:py-1.5 file:text-blue-200"
            />
            <button
              type="submit"
              disabled={!certFile || busy}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Certificate
            </button>
          </div>
        </form>

        {/* 4. Manage Custom Added Items */}
        {(customExperiences.length > 0 || customCertificates.length > 0) && (
          <div className="rounded-3xl glass p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Custom Added Items
            </h2>

            {customExperiences.map((exp) => (
              <div
                key={exp.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-white">
                    {exp.company} — {exp.role}
                  </p>
                  <p className="text-xs text-slate-400">{exp.period ?? "Experience"}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete("experience", exp.id)}
                  className="inline-flex items-center gap-1 rounded-xl bg-rose-500/15 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-500/25"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ))}

            {customCertificates.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{cert.title}</p>
                  <p className="text-xs text-slate-400">
                    {cert.organization} &bull; {cert.completionDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete("certificate", cert.id)}
                  className="inline-flex items-center gap-1 rounded-xl bg-rose-500/15 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-500/25"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
