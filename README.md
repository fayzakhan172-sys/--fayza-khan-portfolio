# Fayza Khan — 3D & Interactive Terminal Portfolio

Interactive, responsive Next.js + Three.js + React Three Fiber + Tailwind CSS + Framer Motion portfolio built for **Fayza Khan** (*Data Analyst | Data Science Enthusiast | GenAI Explorer*).

## Key Features
- **Interactive 3D Hero Scene:** Rotating Three.js cyber globe, orbital rings, starfield, and 3D-framed portrait with floating tech badges.
- **Hybrid Interactive Terminal (`>_`):** Press `Ctrl + \`` or click **Terminal** in the navbar/hero to explore with shell commands (`help`, `whoami`, `experience`, `skills`, `projects`, `p23`, `certs`, `contact`, `resume`, `ask <question>`).
- **Ask Fayza AI Assistant:** Grounded portfolio Q&A widget backed by `/api/ask-fayza` (works out of the box and supports optional `GROQ_API_KEY`).
- **4 Separate Experience Cards:** Sriyaan Technologies, TechnoTask Business Solutions, Ecom Birds, and GG Commerce.
- **Sheryians P-23 & MBA Memories Gallery:** Click-to-expand lightbox gallery with real photographs.
- **Verified Certificates & Resume Download:** View Sheryians Certificate of Excellence, Sriyaan Experience Certificate PDF, and download the ATS Resume PDF.

## Running Locally
```bash
npm install
npm run dev
```

## Optional Environment Variables (`.env.local`)
- `GROQ_API_KEY` — Enables LLM-powered responses for **Ask Fayza** (falls back to verified local Q&A index when unset).
- `RESEND_API_KEY` — Enables automated email forwarding on the Contact form.

## Updating Portfolio Content
Edit [src/data/portfolio.ts](src/data/portfolio.ts) to add new projects, certificates, or photos.
