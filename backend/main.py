import json
import os
import re
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Literal

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, Header, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from portfolio_data import (
    BASE_CERTIFICATES,
    BASE_EXPERIENCES,
    EDUCATION,
    PERSONAL_INFO,
    PROJECTS,
    SKILL_CATEGORIES,
)

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "custom_portfolio.json"
STORAGE_DIR = BASE_DIR / "storage"
UPLOADS_DIR = STORAGE_DIR / "uploads"
RESUME_DIR = STORAGE_DIR / "resume"
CONTACT_LOG = BASE_DIR / "data" / "contact_messages.jsonl"

MAX_FILE_BYTES = 15 * 1024 * 1024
ALLOWED_IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
ALLOWED_DOC_EXTS = {".pdf", ".jpg", ".jpeg", ".png", ".webp"}
EMAIL_REGEX = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")

for folder in (DATA_FILE.parent, UPLOADS_DIR, RESUME_DIR):
    folder.mkdir(parents=True, exist_ok=True)

app = FastAPI(
    title="Fayza Khan Portfolio API",
    version="1.0.0",
    description="FastAPI backend powering Ask Fayza, Contact, and Resume/Experience management.",
)

raw_origins = os.getenv(
    "ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
)
allowed_origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")
app.mount("/resume", StaticFiles(directory=str(RESUME_DIR)), name="resume")


def read_custom_store() -> dict[str, Any]:
    if not DATA_FILE.exists():
        return {"experiences": [], "certificates": [], "resumeUpdatedAt": None}
    try:
        data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
        return {
            "experiences": data.get("experiences", []),
            "certificates": data.get("certificates", []),
            "resumeUpdatedAt": data.get("resumeUpdatedAt"),
        }
    except Exception:
        return {"experiences": [], "certificates": [], "resumeUpdatedAt": None}


def write_custom_store(store: dict[str, Any]) -> None:
    DATA_FILE.write_text(json.dumps(store, indent=2), encoding="utf-8")


def verify_admin(passcode: str | None) -> None:
    required = os.getenv("ADMIN_PASSCODE", "").strip()
    if required and passcode != required:
        raise HTTPException(status_code=401, detail="Invalid admin passcode.")


def sanitize_filename(name: str) -> str:
    base = Path(name).name
    cleaned = re.sub(r"[^a-zA-Z0-9._-]", "-", base)
    return re.sub(r"-+", "-", cleaned)


async def save_upload(
    file: UploadFile,
    target_dir: Path,
    url_prefix: str,
    allowed_exts: set[str],
    fixed_name: str | None = None,
    base_url: str = "",
) -> tuple[str, str]:
    content = await file.read()
    if not content or len(content) > MAX_FILE_BYTES:
        raise HTTPException(
            status_code=400, detail="File must be non-empty and under 15 MB."
        )
    ext = Path(file.filename or "").suffix.lower()
    if ext not in allowed_exts:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {ext}")

    filename = fixed_name or f"{int(time.time() * 1000)}-{sanitize_filename(file.filename or 'file' + ext)}"
    dest = target_dir / filename
    dest.write_bytes(content)

    relative_url = f"{url_prefix}/{filename}"
    public_url = f"{base_url.rstrip('/')}{relative_url}" if base_url else relative_url
    return public_url, ext


def answer_from_verified_portfolio(
    query: str, experiences: list[dict[str, Any]], certificates: list[dict[str, Any]]
) -> str:
    q = query.lower()

    if any(k in q for k in ("phone", "number", "mobile", "call")):
        return (
            "For privacy on the public site, Fayza's phone number is only shared "
            "inside her downloadable ATS Resume PDF. You can download it from the hero "
            "section or reach out via fayzakhan172@gmail.com or LinkedIn."
        )

    if any(
        k in q
        for k in ("experience", "intern", "sriyaan", "technotask", "ecom", "gg", "work")
    ):
        lines = [
            f"• {e['company']} — {e['role']}"
            + (f" ({e['period']})" if e.get("period") else "")
            for e in experiences
        ]
        return (
            f"Fayza Khan has experience across {len(experiences)} separate organizations:\n"
            + "\n".join(lines)
            + "\n\nHer latest Data Analytics role was a 6-month Paid Data Analyst Internship "
            "at Sriyaan Technologies (May 2026 – Oct 2026)."
        )

    if any(k in q for k in ("education", "mba", "bcom", "college", "degree")):
        return "\n".join(
            f"• {ed['degree']} ({ed['specialization']}) — {ed['institution']} ({ed['period']})"
            for ed in EDUCATION
        )

    if any(
        k in q
        for k in ("skill", "tech", "python", "sql", "genai", "rag", "power bi", "fastapi")
    ):
        return "\n".join(
            f"• {c['title']}: {', '.join(c['skills'])}" for c in SKILL_CATEGORIES
        )

    if any(k in q for k in ("project", "fake job", "netflix", "sentiment")):
        return "Here are Fayza's documented projects:\n" + "\n".join(
            f"• {p['title']} [{', '.join(p['technologies'])}]: {p['results']}"
            for p in PROJECTS
        )

    if any(k in q for k in ("cert", "sheryians", "p-23", "p23")):
        return "Certificates & Training:\n" + "\n".join(
            f"• {c['title']} — {c['organization']} ({c['completionDate']})"
            for c in certificates
        )

    if any(
        k in q for k in ("contact", "email", "linkedin", "github", "hire", "location")
    ):
        return (
            f"You can connect with Fayza Khan ({PERSONAL_INFO['location']}) via:\n"
            f"• Email: {PERSONAL_INFO['email']}\n"
            f"• LinkedIn: {PERSONAL_INFO['linkedin']}\n"
            f"• GitHub: {PERSONAL_INFO['github']}\n"
            "• Resume: Available via the Download Resume button."
        )

    return (
        f"I'm Fayza's portfolio assistant! Fayza Khan is a {PERSONAL_INFO['title']} "
        f"based in {PERSONAL_INFO['location']}. Try asking about her 'experience', "
        "'skills', 'projects', 'education', 'certificates', or 'contact'."
    )


class AskRequest(BaseModel):
    question: str


class ContactRequest(BaseModel):
    name: str
    email: str
    subject: str = "Portfolio Inquiry"
    message: str


class DeleteRequest(BaseModel):
    kind: Literal["experience", "certificate"]
    id: str


@app.get("/health")
def health():
    return {"status": "ok", "service": "fayza-portfolio-fastapi"}


@app.post("/api/ask-fayza")
async def ask_fayza(payload: AskRequest):
    question = payload.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Question is required.")

    custom = read_custom_store()
    experiences = [*custom["experiences"], *BASE_EXPERIENCES]
    certificates = [*custom["certificates"], *BASE_CERTIFICATES]

    groq_key = os.getenv("GROQ_API_KEY", "").strip()
    if groq_key:
        context = json.dumps(
            {
                "personal": PERSONAL_INFO,
                "education": EDUCATION,
                "experiences": experiences,
                "skills": SKILL_CATEGORIES,
                "projects": PROJECTS,
                "certificates": certificates,
            }
        )
        try:
            async with httpx.AsyncClient(timeout=20.0) as client:
                res = await client.post(
                    "https://api.groq.com/openai/v1/chat/completions",
                    headers={
                        "Authorization": f"Bearer {groq_key}",
                        "Content-Type": "application/json",
                    },
                    json={
                        "model": "llama-3.1-8b-instant",
                        "temperature": 0.2,
                        "messages": [
                            {
                                "role": "system",
                                "content": (
                                    "You are 'Ask Fayza', a concise, factual assistant on Fayza Khan's portfolio. "
                                    "Answer ONLY using the provided JSON facts. Never invent dates, skills, companies, "
                                    "or phone numbers. If asked for a phone number, say it is available in her resume PDF."
                                ),
                            },
                            {
                                "role": "user",
                                "content": f"Portfolio Facts:\n{context}\n\nVisitor Question: {question}",
                            },
                        ],
                    },
                )
            if res.status_code == 200:
                answer = (
                    res.json()
                    .get("choices", [{}])[0]
                    .get("message", {})
                    .get("content", "")
                    .strip()
                )
                if answer:
                    return {"answer": answer, "source": "fastapi-groq-llm"}
        except Exception:
            pass

    return {
        "answer": answer_from_verified_portfolio(question, experiences, certificates),
        "source": "fastapi-verified-index",
    }


@app.post("/api/contact")
async def submit_contact(payload: ContactRequest):
    name = payload.name.strip()
    email = payload.email.strip()
    subject = payload.subject.strip() or "Portfolio Inquiry"
    message = payload.message.strip()

    if not name or not email or not message:
        raise HTTPException(
            status_code=400, detail="Please fill in your name, email, and message."
        )
    if not EMAIL_REGEX.match(email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")

    record = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "name": name,
        "email": email,
        "subject": subject,
        "message": message,
    }
    with CONTACT_LOG.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(record) + "\n")

    resend_key = os.getenv("RESEND_API_KEY", "").strip()
    if resend_key:
        async with httpx.AsyncClient(timeout=15.0) as client:
            res = await client.post(
                "https://api.resend.com/emails",
                headers={
                    "Authorization": f"Bearer {resend_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "from": "Portfolio Contact <onboarding@resend.dev>",
                    "to": ["fayzakhan172@gmail.com"],
                    "reply_to": email,
                    "subject": f"[Portfolio] {subject} — from {name}",
                    "text": f"Name: {name}\nEmail: {email}\nSubject: {subject}\n\n{message}",
                },
            )
            if res.status_code >= 400:
                raise HTTPException(
                    status_code=502,
                    detail="Failed to forward email. Please email fayzakhan172@gmail.com directly.",
                )
        return {
            "ok": True,
            "mode": "email-dispatched",
            "message": "Thank you! Your message has been delivered to Fayza Khan.",
        }

    return {
        "ok": True,
        "mode": "validated",
        "message": "Message recorded on FastAPI backend! Use the direct email button or configure RESEND_API_KEY for automated mail forwarding.",
    }


@app.get("/api/admin")
def get_admin_data(request: Request):
    custom = read_custom_store()
    resume_file = RESUME_DIR / "Fayza-Khan-Resume.pdf"
    base_url = str(request.base_url).rstrip("/")
    resume_url = (
        f"{base_url}/resume/Fayza-Khan-Resume.pdf" if resume_file.exists() else None
    )
    return {
        "experiences": [*custom["experiences"], *BASE_EXPERIENCES],
        "certificates": [*custom["certificates"], *BASE_CERTIFICATES],
        "customExperiences": custom["experiences"],
        "customCertificates": custom["certificates"],
        "resumeUpdatedAt": custom["resumeUpdatedAt"],
        "resumeUrl": resume_url,
        "passcodeRequired": bool(os.getenv("ADMIN_PASSCODE", "").strip()),
    }


@app.post("/api/admin")
async def post_admin_data(
    request: Request,
    action: str = Form(...),
    x_admin_passcode: str | None = Header(default=None),
    file: UploadFile | None = File(default=None),
    certificate: UploadFile | None = File(default=None),
    company: str = Form(default=""),
    role: str = Form(default=""),
    location: str = Form(default=""),
    period: str = Form(default=""),
    badge: str = Form(default=""),
    responsibilities: str = Form(default=""),
    skills: str = Form(default=""),
    organization: str = Form(default=""),
    title: str = Form(default=""),
    subtitle: str = Form(default=""),
    completionDate: str = Form(default=""),
    verifiedNote: str = Form(default=""),
):
    verify_admin(x_admin_passcode)
    store = read_custom_store()
    base_url = str(request.base_url).rstrip("/")

    if action == "upload-resume":
        if file is None:
            raise HTTPException(status_code=400, detail="Please attach a PDF resume.")
        resume_url, _ = await save_upload(
            file,
            RESUME_DIR,
            "/resume",
            {".pdf"},
            fixed_name="Fayza-Khan-Resume.pdf",
            base_url=base_url,
        )
        store["resumeUpdatedAt"] = datetime.now(timezone.utc).isoformat()
        write_custom_store(store)
        return {
            "ok": True,
            "message": "Resume PDF updated on FastAPI backend!",
            "resumeUpdatedAt": store["resumeUpdatedAt"],
            "resumeUrl": resume_url,
        }

    if action == "add-experience":
        if not company.strip() or not role.strip() or not responsibilities.strip():
            raise HTTPException(
                status_code=400,
                detail="Company, role, and responsibilities are required.",
            )

        cert_url = None
        cert_type = None
        if certificate is not None and certificate.filename:
            cert_url, ext = await save_upload(
                certificate,
                UPLOADS_DIR,
                "/uploads",
                ALLOWED_DOC_EXTS,
                base_url=base_url,
            )
            cert_type = "image" if ext in ALLOWED_IMAGE_EXTS else "pdf"

        new_exp: dict[str, Any] = {
            "id": f"custom-exp-{int(time.time() * 1000)}",
            "company": company.strip(),
            "role": role.strip(),
            "responsibilities": [
                re.sub(r"^[-•*]\s*", "", line).strip()
                for line in responsibilities.splitlines()
                if line.strip()
            ],
            "skillsHighlighted": [s.strip() for s in skills.split(",") if s.strip()],
        }
        if location.strip():
            new_exp["location"] = location.strip()
        if period.strip():
            new_exp["period"] = period.strip()
        if badge.strip():
            new_exp["badge"] = badge.strip()
        if cert_url:
            new_exp["certificateUrl"] = cert_url
            new_exp["certificateLabel"] = "View Experience Letter"

        store["experiences"].insert(0, new_exp)

        if cert_url and cert_type:
            store["certificates"].insert(
                0,
                {
                    "id": f"custom-cert-{int(time.time() * 1000)}",
                    "organization": company.strip(),
                    "title": f"{role.strip()} — Experience Letter",
                    "subtitle": f"Tenure: {period.strip()}"
                    if period.strip()
                    else f"Role at {company.strip()}",
                    "completionDate": period.strip() or "Added via Portfolio Manager",
                    "fileUrl": cert_url,
                    "fileType": cert_type,
                    "verifiedNote": "Uploaded Credential",
                },
            )

        write_custom_store(store)
        return {
            "ok": True,
            "message": f"Added experience for {company.strip()}!",
            "experience": new_exp,
        }

    if action == "add-certificate":
        if not organization.strip() or not title.strip() or file is None:
            raise HTTPException(
                status_code=400,
                detail="Organization, title, and a PDF or image file are required.",
            )
        cert_url, ext = await save_upload(
            file, UPLOADS_DIR, "/uploads", ALLOWED_DOC_EXTS, base_url=base_url
        )
        new_cert = {
            "id": f"custom-cert-{int(time.time() * 1000)}",
            "organization": organization.strip(),
            "title": title.strip(),
            "subtitle": subtitle.strip() or organization.strip(),
            "completionDate": completionDate.strip() or "Verified",
            "fileUrl": cert_url,
            "fileType": "image" if ext in ALLOWED_IMAGE_EXTS else "pdf",
            "verifiedNote": verifiedNote.strip() or "Uploaded Certificate",
        }
        store["certificates"].insert(0, new_cert)
        write_custom_store(store)
        return {
            "ok": True,
            "message": f"Added certificate '{title.strip()}'!",
            "certificate": new_cert,
        }

    raise HTTPException(status_code=400, detail="Unsupported action.")


@app.delete("/api/admin")
def delete_admin_item(
    payload: DeleteRequest,
    x_admin_passcode: str | None = Header(default=None),
):
    verify_admin(x_admin_passcode)
    store = read_custom_store()
    if payload.kind == "experience":
        store["experiences"] = [
            e for e in store["experiences"] if e.get("id") != payload.id
        ]
    else:
        store["certificates"] = [
            c for c in store["certificates"] if c.get("id") != payload.id
        ]
    write_custom_store(store)
    return {"ok": True}
