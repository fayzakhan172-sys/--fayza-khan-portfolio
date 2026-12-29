import fs from "fs/promises";
import path from "path";
import {
  CERTIFICATES,
  CertificateItem,
  EXPERIENCES,
  ExperienceItem,
  PERSONAL_INFO,
} from "@/data/portfolio";

export interface CustomPortfolioStore {
  experiences: ExperienceItem[];
  certificates: CertificateItem[];
  resumeUpdatedAt: string | null;
}

const CUSTOM_STORE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "custom-portfolio.json"
);

export async function readCustomStore(): Promise<CustomPortfolioStore> {
  try {
    const raw = await fs.readFile(CUSTOM_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CustomPortfolioStore>;
    return {
      experiences: Array.isArray(parsed.experiences) ? parsed.experiences : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      resumeUpdatedAt: parsed.resumeUpdatedAt ?? null,
    };
  } catch {
    return { experiences: [], certificates: [], resumeUpdatedAt: null };
  }
}

export async function writeCustomStore(store: CustomPortfolioStore): Promise<void> {
  await fs.mkdir(path.dirname(CUSTOM_STORE_PATH), { recursive: true });
  await fs.writeFile(CUSTOM_STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export async function getMergedPortfolioData() {
  const remoteBase = (
    process.env.BACKEND_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    ""
  )
    .trim()
    .replace(/\/+$/, "");

  if (remoteBase) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(`${remoteBase}/api/admin`, {
        cache: "no-store",
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.ok) {
        const data = (await res.json()) as {
          experiences?: ExperienceItem[];
          certificates?: CertificateItem[];
          customExperiences?: ExperienceItem[];
          customCertificates?: CertificateItem[];
          resumeUpdatedAt?: string | null;
          resumeUrl?: string | null;
        };
        return {
          experiences: data.experiences ?? EXPERIENCES,
          certificates: data.certificates ?? CERTIFICATES,
          customExperiences: data.customExperiences ?? [],
          customCertificates: data.customCertificates ?? [],
          resumeUpdatedAt: data.resumeUpdatedAt ?? null,
          resumeUrl: data.resumeUrl || PERSONAL_INFO.resumeUrl,
        };
      }
    } catch {
      // Fallback safely to local data if remote backend is sleeping or unreachable
    }
  }

  const custom = await readCustomStore();
  return {
    experiences: [...custom.experiences, ...EXPERIENCES],
    certificates: [...custom.certificates, ...CERTIFICATES],
    customExperiences: custom.experiences,
    customCertificates: custom.certificates,
    resumeUpdatedAt: custom.resumeUpdatedAt,
    resumeUrl: PERSONAL_INFO.resumeUrl,
  };
}
