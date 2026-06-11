# PlaceAI — Placement Copilot

A **medium-level, client-side web app** that helps college students assess placement readiness. No backend, no API keys, no ML model files — everything runs in the browser using rule-based logic.

## Features

- **Placement probability** — weighted score + sigmoid formula
- **Salary estimate** — expected CTC range in LPA
- **Company matching** — top 5 recruiters matched to your profile
- **Skill gap analysis** — strengths, weaknesses, and recommendations
- **30-day roadmap** — week-by-week preparation plan
- **Analysis history** — saved in localStorage

## Quick Start

From the project root :

```bash
npm install --prefix frontend
npm run dev
```

Or from the `frontend` folder:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS + shadcn/ui
- Recharts for visualizations

## Project Structure

```
frontend/
├── app/              → Pages (landing + analyze)
├── components/       → UI components
└── lib/              → Rule-based analysis engine
    ├── placement-engine.ts
    ├── company-matcher.ts
    ├── skill-gap.ts
    ├── roadmap.ts
    └── analyze.ts
```

## How Scoring Works

All predictions use transparent formulas:

1. **Strength score** — weighted combination of CGPA, aptitude, coding, communication, projects, internships, certifications
2. **Placement probability** — sigmoid function on strength score
3. **Package** — linear mapping from strength score
4. **Companies** — weighted match against predefined recruiter profiles
5. **Skill gap & roadmap** — threshold-based rules tailored to weak areas

No external services or trained model files required.
