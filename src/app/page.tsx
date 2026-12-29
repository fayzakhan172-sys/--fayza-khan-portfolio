import { getMergedPortfolioData } from "@/lib/portfolio-store";
import PortfolioClient from "@/components/PortfolioClient";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const { experiences, certificates, resumeUrl } = await getMergedPortfolioData();

  return (
    <PortfolioClient
      experiences={experiences}
      certificates={certificates}
      resumeUrl={resumeUrl}
    />
  );
}
