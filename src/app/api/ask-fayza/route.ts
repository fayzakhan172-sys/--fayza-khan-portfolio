import { NextRequest, NextResponse } from "next/server";
import {
  CertificateItem,
  EDUCATION,
  ExperienceItem,
  PERSONAL_INFO,
  PROJECTS,
  SHERYIANS_JOURNEY,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { getMergedPortfolioData } from "@/lib/portfolio-store";

function answerFromVerifiedPortfolio(
  query: string,
  experiences: ExperienceItem[],
  certificates: CertificateItem[]
): string {
  const q = query.toLowerCase();

  if (q.includes("phone") || q.includes("number") || q.includes("mobile") || q.includes("call")) {
    return "For privacy on the public site, Fayza's phone number is only shared inside her downloadable ATS Resume PDF. You can download it from the hero section or reach out via fayzakhan172@gmail.com or LinkedIn.";
  }

  if (q.includes("experience") || q.includes("intern") || q.includes("sriyaan") || q.includes("technotask") || q.includes("ecom") || q.includes("gg") || q.includes("work")) {
    const expSummary = experiences.map(
      (e) => `• ${e.company} — ${e.role}${e.period ? ` (${e.period})` : ""}`
    ).join("\n");
    return `Fayza Khan has experience across ${experiences.length} separate organizations:\n${expSummary}\n\nHer latest Data Analytics role was a 6-month Paid Data Analyst Internship at Sriyaan Technologies (May 2026 – Oct 2026), working on ~1M-row datasets, Python, SQL, Power BI, and Excel reporting.`;
  }

  if (q.includes("education") || q.includes("mba") || q.includes("bcom") || q.includes("college") || q.includes("degree")) {
    return EDUCATION.map(
      (ed) => `• ${ed.degree}${ed.specialization ? ` (${ed.specialization})` : ""} — ${ed.institution} (${ed.period})`
    ).join("\n");
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("python") || q.includes("sql") || q.includes("genai") || q.includes("rag") || q.includes("power bi") || q.includes("fastapi")) {
    return SKILL_CATEGORIES.map((c) => `• ${c.title}: ${c.skills.join(", ")}`).join("\n");
  }

  if (q.includes("project") || q.includes("fake job") || q.includes("netflix") || q.includes("sentiment")) {
    return (
      "Here are Fayza's documented projects:\n" +
      PROJECTS.map((p) => `• ${p.title} [${p.technologies.join(", ")}]: ${p.results}`).join("\n")
    );
  }

  if (q.includes("cert") || q.includes("sheryians") || q.includes("p-23") || q.includes("p23")) {
    const certs = certificates.map((c) => `• ${c.title} — ${c.organization} (${c.completionDate})`).join("\n");
    return `Certificates & Training:\n${certs}\n\nSheryians Journey: ${SHERYIANS_JOURNEY.batch} (${SHERYIANS_JOURNEY.duration}) — ${SHERYIANS_JOURNEY.heading}.`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("github") || q.includes("hire") || q.includes("location")) {
    return `You can connect with Fayza Khan (${PERSONAL_INFO.location}) via:\n• Email: ${PERSONAL_INFO.email}\n• LinkedIn: ${PERSONAL_INFO.linkedin}\n• GitHub: ${PERSONAL_INFO.github}\n• Resume: Available via the Download Resume button.`;
  }

  return `I'm Fayza's portfolio assistant! Fayza Khan is a ${PERSONAL_INFO.title} based in ${PERSONAL_INFO.location}. She combines an MBA (HRM & Banking and Finance, 2024–2026) and B.Com (Computer Applications) with a 6-month Paid Data Analyst Internship at Sriyaan Technologies and Data Science training at Sheryians Coding School (P-23 Batch).\n\nTry asking about her "experience", "skills", "projects", "education", "certificates", or "contact"!`;
}

export async function POST(request: NextRequest) {
  try {
    const { question } = (await request.json()) as { question?: string };
    const cleanQuestion = question?.trim();
    if (!cleanQuestion) {
      return NextResponse.json({ error: "Question is required." }, { status: 400 });
    }

    const { experiences, certificates } = await getMergedPortfolioData();
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      const context = JSON.stringify({
        personal: {
          name: PERSONAL_INFO.name,
          title: PERSONAL_INFO.title,
          location: PERSONAL_INFO.location,
          email: PERSONAL_INFO.email,
          objective: PERSONAL_INFO.objective,
        },
        education: EDUCATION.map(({ photos, ...rest }) => rest),
        experiences,
        skills: SKILL_CATEGORIES,
        projects: PROJECTS,
        certificates,
        sheryians: SHERYIANS_JOURNEY,
      });

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          temperature: 0.2,
          messages: [
            {
              role: "system",
              content:
                "You are 'Ask Fayza', a concise, factual assistant on Fayza Khan's portfolio. Answer ONLY using the provided JSON facts. Never invent dates, skills, companies, or phone numbers. If asked for a phone number, say it is available in her downloadable resume PDF.",
            },
            {
              role: "user",
              content: `Portfolio Facts:\n${context}\n\nVisitor Question: ${cleanQuestion}`,
            },
          ],
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const answer = data.choices?.[0]?.message?.content?.trim();
        if (answer) {
          return NextResponse.json({ answer, source: "groq-llm" });
        }
      }
    }

    return NextResponse.json({
      answer: answerFromVerifiedPortfolio(cleanQuestion, experiences, certificates),
      source: "verified-portfolio-index",
    });
  } catch {
    return NextResponse.json({ error: "Unable to process question." }, { status: 400 });
  }
}
