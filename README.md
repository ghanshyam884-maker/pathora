# Pathora — AI-powered career and learning companion

A React + Vite hackathon prototype for AI in Education. Pathora connects a student's real academic background, skills and interests to career exploration and a practical learning roadmap. It also includes a local PDF reader with document-grounded AI chat and a learning techniques library.

## Features
- Local sign-up/sign-in and student profile (browser localStorage)
- Groq-powered career recommendations grounded in the student's saved profile
- Groq-generated 5-stage learning roadmap with locally saved milestone progress
- PDF text extraction in the browser using PDF.js and document Q&A through Groq
- Practical learning tips (not generic AI-generated advice)
- Responsive white and orange interface, selective claymorphism, Lucide icons and real Unsplash photography

## Run locally
1. Install Node.js 20 or newer.
2. Extract the ZIP and open the project folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your Groq key to `VITE_GROQ_API_KEY` in `.env`.
6. Run `npm run dev` and open the local URL printed by Vite.
7. Run `npm run build` to create a production build.

Get a Groq API key at https://console.groq.com/keys.

## Important prototype limitations
- **No backend by design.** Accounts, profile, generated recommendations, roadmap and progress are stored in localStorage on the current browser/device. This is not secure authentication and does not sync across devices. Do not use real passwords or sensitive personal data.
- **Groq key exposure.** Vite's `VITE_` environment variables are included in browser-delivered code. Anyone using a deployed demo can inspect the key and consume its quota. Use a temporary, restricted demo key and rotate it after the event. A production application needs a server-side proxy or backend to protect API credentials.
- PDF text is extracted locally. When a student asks a question, relevant page excerpts (up to 10,000 characters) are sent to Groq with a capped response size to help stay within model token limits. Scanned/image-only PDFs need OCR, which is not included.
- Unsplash images load from the internet and require connectivity.
- Career suggestions are exploratory guidance, not guarantees of admission, employment or salary. Students should verify requirements with educators and current official sources.

## 2.5-minute hackathon walkthrough
1. **0:00–0:20 — Problem:** Students have subjects and skills but lack a clear connection between what they study and possible careers.
2. **0:20–0:45 — Profile:** Create an account and enter real education, subjects, skills and interests.
3. **0:45–1:20 — Career discovery:** Generate three tailored career directions and show the reasoning, skill gaps and first steps.
4. **1:20–1:50 — Roadmap:** Build a five-stage plan and mark a milestone complete.
5. **1:50–2:15 — PDF companion:** Upload an actual class PDF, ask a question and show page-referenced answers.
6. **2:15–2:30 — Close:** Pathora connects career direction, learning actions and everyday study in one student workspace.

## Stack
React, Vite, React Router, Groq Chat Completions API, PDF.js, localStorage, Lucide React and CSS.
