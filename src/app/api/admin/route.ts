import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { CertificateItem, ExperienceItem } from "@/data/portfolio";
import {
  getMergedPortfolioData,
  readCustomStore,
  writeCustomStore,
} from "@/lib/portfolio-store";

const MAX_FILE_BYTES = 15 * 1024 * 1024;
const ALLOWED_IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const ALLOWED_DOC_EXTS = new Set([".pdf", ".jpg", ".jpeg", ".png", ".webp"]);

function sanitizeBaseName(name: string): string {
  return path
    .basename(name)
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-");
}

function isAuthorized(request: NextRequest): boolean {
  const required = process.env.ADMIN_PASSCODE;
  if (!required) return true;
  return request.headers.get("x-admin-passcode") === required;
}

async function saveUploadedFile(
  file: File,
  targetSubdir: "uploads" | "resume",
  allowedExts: Set<string>,
  fixedFilename?: string
): Promise<{ publicUrl: string; ext: string }> {
  if (file.size === 0 || file.size > MAX_FILE_BYTES) {
    throw new Error("File must be non-empty and under 15 MB.");
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!allowedExts.has(ext)) {
    throw new Error(`Unsupported file type: ${ext}`);
  }

  const dir = path.join(process.cwd(), "public", targetSubdir);
  await fs.mkdir(dir, { recursive: true });

  const safeName =
    fixedFilename ?? `${Date.now()}-${sanitizeBaseName(file.name)}`;
  const destPath = path.join(dir, safeName);

  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(destPath, buffer);

  return {
    publicUrl: `/${targetSubdir}/${safeName}`,
    ext,
  };
}

export async function GET() {
  const merged = await getMergedPortfolioData();
  return NextResponse.json({
    ...merged,
    passcodeRequired: Boolean(process.env.ADMIN_PASSCODE),
  });
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Invalid admin passcode." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const action = String(formData.get("action") ?? "").trim();
    const store = await readCustomStore();

    if (action === "upload-resume") {
      const file = formData.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Please attach a PDF resume." }, { status: 400 });
      }

      await saveUploadedFile(
        file,
        "resume",
        new Set([".pdf"]),
        "Fayza-Khan-Resume.pdf"
      );

      store.resumeUpdatedAt = new Date().toISOString();
      await writeCustomStore(store);

      return NextResponse.json({
        ok: true,
        message: "Resume PDF updated successfully!",
        resumeUpdatedAt: store.resumeUpdatedAt,
      });
    }

    if (action === "add-experience") {
      const company = String(formData.get("company") ?? "").trim();
      const role = String(formData.get("role") ?? "").trim();
      const location = String(formData.get("location") ?? "").trim();
      const period = String(formData.get("period") ?? "").trim();
      const badge = String(formData.get("badge") ?? "").trim();
      const responsibilitiesRaw = String(formData.get("responsibilities") ?? "").trim();
      const skillsRaw = String(formData.get("skills") ?? "").trim();

      if (!company || !role || !responsibilitiesRaw) {
        return NextResponse.json(
          { error: "Company, role, and at least one responsibility are required." },
          { status: 400 }
        );
      }

      let certificateUrl: string | undefined;
      let certificateFileType: "pdf" | "image" | undefined;
      const certFile = formData.get("certificate");

      if (certFile instanceof File && certFile.size > 0) {
        const saved = await saveUploadedFile(certFile, "uploads", ALLOWED_DOC_EXTS);
        certificateUrl = saved.publicUrl;
        certificateFileType = ALLOWED_IMAGE_EXTS.has(saved.ext) ? "image" : "pdf";
      }

      const id = `custom-exp-${Date.now()}`;
      const newExp: ExperienceItem = {
        id,
        company,
        role,
        ...(location ? { location } : {}),
        ...(period ? { period } : {}),
        ...(badge ? { badge } : {}),
        responsibilities: responsibilitiesRaw
          .split(/\r?\n/)
          .map((line) => line.replace(/^[-•*]\s*/, "").trim())
          .filter(Boolean),
        skillsHighlighted: skillsRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        ...(certificateUrl
          ? {
              certificateUrl,
              certificateLabel: "View Experience Letter",
            }
          : {}),
      };

      store.experiences.unshift(newExp);

      if (certificateUrl && certificateFileType) {
        const linkedCert: CertificateItem = {
          id: `custom-cert-${Date.now()}`,
          organization: company,
          title: `${role} — Experience Letter`,
          subtitle: period ? `Tenure: ${period}` : `Role at ${company}`,
          completionDate: period || "Added via Portfolio Manager",
          fileUrl: certificateUrl,
          fileType: certificateFileType,
          verifiedNote: "Uploaded Credential",
        };
        store.certificates.unshift(linkedCert);
      }

      await writeCustomStore(store);

      return NextResponse.json({
        ok: true,
        message: `Added experience for ${company}!`,
        experience: newExp,
      });
    }

    if (action === "add-certificate") {
      const organization = String(formData.get("organization") ?? "").trim();
      const title = String(formData.get("title") ?? "").trim();
      const subtitle = String(formData.get("subtitle") ?? "").trim();
      const completionDate = String(formData.get("completionDate") ?? "").trim();
      const verifiedNote = String(formData.get("verifiedNote") ?? "").trim();
      const file = formData.get("file");

      if (!organization || !title || !(file instanceof File) || file.size === 0) {
        return NextResponse.json(
          { error: "Organization, title, and a PDF or image file are required." },
          { status: 400 }
        );
      }

      const saved = await saveUploadedFile(file, "uploads", ALLOWED_DOC_EXTS);
      const newCert: CertificateItem = {
        id: `custom-cert-${Date.now()}`,
        organization,
        title,
        subtitle: subtitle || organization,
        completionDate: completionDate || "Verified",
        fileUrl: saved.publicUrl,
        fileType: ALLOWED_IMAGE_EXTS.has(saved.ext) ? "image" : "pdf",
        verifiedNote: verifiedNote || "Uploaded Certificate",
      };

      store.certificates.unshift(newCert);
      await writeCustomStore(store);

      return NextResponse.json({
        ok: true,
        message: `Added certificate "${title}"!`,
        certificate: newCert,
      });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save update.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Invalid admin passcode." }, { status: 401 });
  }

  try {
    const { kind, id } = (await request.json()) as {
      kind?: "experience" | "certificate";
      id?: string;
    };
    if (!kind || !id) {
      return NextResponse.json({ error: "Missing kind or id." }, { status: 400 });
    }

    const store = await readCustomStore();
    if (kind === "experience") {
      store.experiences = store.experiences.filter((item) => item.id !== id);
    } else if (kind === "certificate") {
      store.certificates = store.certificates.filter((item) => item.id !== id);
    }
    await writeCustomStore(store);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete item." }, { status: 400 });
  }
}
