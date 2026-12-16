<div align="center">
  <img src="public/favicon.svg" alt="Tryout Kedinasan Logo" width="84" />
  <h1>Tryout Kedinasan 2026</h1>
  <p><strong>CPNS &amp; Sekolah Kedinasan Exam Simulation Platform Powered by Google Gemini</strong></p>
  <p>
    <a href="#project-overview">Overview</a> ·
    <a href="#features">Features</a> ·
    <a href="#tech-stack">Tech Stack</a> ·
    <a href="#screenshots">Screenshots</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#testing">Testing</a>
  </p>
</div>

---

## Project Overview

**Tryout Kedinasan 2026** is a client-side exam simulation platform for Indonesian CPNS / Sekolah Kedinasan entrance tests (**110 SKD questions**: 30 TWK, 35 TIU, 45 TKP). Built with **React 19**, **TypeScript**, **Zustand**, and **KaTeX**, it generates fresh question sets dynamically via the **Google Gemini API (`@google/genai`)** with structured blueprint validation and instant scoring analytics.

---

## Features

- **Dynamic AI Question Generation (`services/ai.ts` & `blueprint.ts`):** Generates 110-question SKD exam sessions across TWK, TIU, and TKP blueprints with schema validation (`validators/questionValidator.ts`).
- **Mathematical Expression Rendering (`MathRenderer.tsx`):** Renders numeric, algebraic, and logic expressions cleanly using **KaTeX**.
- **Interactive Exam & Review Workflow:** Full exam simulator (`/tryout`), detailed answer review (`/review/:id`), score breakdown (`/result/:id`), and persistent attempt history (`/history`) backed by **Zustand** (`useTryoutStore.ts`).
- **Real-Time SKD Scoring (`utils/scoring.ts`):** Computes section scores for TWK, TIU, and TKP immediately upon completion.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend & Language** | React `19.2` · TypeScript `~6.0` · Vite `^8.2` · React Router `v7` |
| **AI & Math Rendering** | `@google/genai` (`^2.17`) · `katex` (`^0.18`) + `react-katex` |
| **State & Styling** | `zustand` (`^5.0`) · Tailwind CSS `^4.3` · `lucide-react` · `clsx` + `tailwind-merge` |
| **Linting & Build** | `oxlint` (`.oxlintrc.json`) · `tsc -b` |

---

## Screenshots

| Home Page (`/`) | Progress Dashboard (`/dashboard`) |
| :---: | :---: |
| ![Tryout Kedinasan Home](docs/screenshots/home.png) | ![Tryout Kedinasan Dashboard](docs/screenshots/dashboard.png) |

---

## Installation

### Prerequisites

- Node.js `20+` and npm
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Local Setup

```powershell
git clone https://github.com/briandicky09/TRYOUT.git
cd TRYOUT
npm install
cp .env.example .env
```

Add your Gemini API key to `.env`, then start the development server:

```powershell
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Environment Configuration

Template provided in [`.env.example`](.env.example):

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_AI_API_KEY` | Google Gemini API key read by `src/pages/GenerateTryout.tsx` (`import.meta.env.VITE_AI_API_KEY`) | `your_gemini_api_key_here` |

---

## Usage

1. Open `/` or `/dashboard` and click **Mulai Try Out Baru** to trigger `/tryout/generate`.
2. Complete the 110-question SKD simulation in `/tryout`.
3. Inspect section scores on `/result/:id`, review explanations on `/review/:id`, and track previous sessions on `/history`.

---

## Testing

```powershell
npm run lint
npm run build
```

**Verified Locally in Audit Session:**
- `npm run lint` (`oxlint`): `0` errors (`2` warnings across 23 files)
- `npm run build` (`tsc -b && vite build`): passed (`1835` modules transformed, built in `3.96s`)

---

## Project Structure

```text
TRYOUT/
├── docs/screenshots/           # Captured application screenshots
├── public/                     # Static icons & favicon
├── src/
│   ├── components/             # Layout, MathRenderer & UI primitives
│   ├── pages/                  # Home, Dashboard, GenerateTryout, Tryout, Result, Review, History
│   ├── services/               # ai.ts (Gemini client) & blueprint.ts
│   ├── store/useTryoutStore.ts # Zustand state & attempt persistence
│   ├── utils/scoring.ts        # TWK/TIU/TKP scoring logic
│   └── validators/             # questionValidator.ts
├── .env.example
├── package.json
└── vite.config.ts
```

---

## Author

**Brian Dicky** — Informatics Student at UPN "Veteran" Jawa Timur  
- GitHub: [github.com/briandicky09](https://github.com/briandicky09)  
- LinkedIn: [linkedin.com/in/briandicky](https://www.linkedin.com/in/briandicky/)
