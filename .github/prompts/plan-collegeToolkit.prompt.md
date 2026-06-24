# Plan: College Toolkit

Planning document derived from the initial `/plan` session. Intended audience: engineers building or extending this project.

---

## Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| Backend | Python 3.12 + FastAPI | Aligns with math/engineering audience; auto-generates Swagger docs |
| Frontend | Next.js 14 + TypeScript | File-based routing, free Vercel deployment, strong typing |
| Database | SQLite via SQLAlchemy ORM | Zero setup for new engineers; one-line swap to PostgreSQL |
| Visualization | Recharts | React-native, TypeScript support, radar + bar + scatter |
| Styling | Tailwind CSS + shadcn/ui | Utility-first, low maintenance |
| College Data | College Scorecard API | Free federal API; acceptance rate, cost, enrollment, STEM flags |

### Why Python + FastAPI over Node.js?
Python is the dominant language in the math/engineering space, making the backend approachable for the target audience. FastAPI auto-generates an interactive OpenAPI UI at `/docs` — strong for demos. Pydantic enforces clean data validation at the schema boundary. SQLAlchemy ORM means the SQLite → PostgreSQL migration path is a one-line config change.

---

## Project Structure

```
college-toolkit/
├── backend/                     # Python 3.12 + FastAPI
│   ├── app/
│   │   ├── main.py              # App entry, CORS config
│   │   ├── database.py          # SQLAlchemy engine + session
│   │   ├── models/              # ORM table definitions
│   │   │   ├── college.py       # name, location, type, enrollment, acceptance_rate, cost
│   │   │   ├── event.py         # college_id, title, type, date, url
│   │   │   ├── faculty.py       # college_id, name, title, dept, email, phone
│   │   │   └── social.py        # college_id, platform, url
│   │   ├── schemas/             # Pydantic request/response shapes (Create, Update, Read)
│   │   ├── routers/             # One FastAPI router per resource
│   │   └── services/
│   │       └── scorecard.py     # College Scorecard API client (data.gov)
│   ├── requirements.txt
│   └── .env.example
├── frontend/                    # Next.js 14 + TypeScript
│   ├── app/
│   │   ├── page.tsx             # Home: search + filter colleges
│   │   ├── colleges/[id]/       # College detail page
│   │   ├── compare/             # Side-by-side comparison with charts
│   │   └── admin/               # Admin CRUD panel
│   ├── components/
│   │   ├── CollegeCard.tsx
│   │   ├── CompareChart.tsx     # Recharts radar + bar
│   │   ├── EventCalendar.tsx
│   │   └── FacultyList.tsx
│   ├── lib/api.ts               # Typed fetch wrapper to backend
│   └── package.json
├── .github/
│   └── prompts/
│       └── plan-collegeToolkit.prompt.md
├── docker-compose.yml           # Runs backend (:8000) + frontend (:3000)
└── README.md
```

---

## Roadmap

- [ ] Phase 1 — Project scaffolding + docker-compose + CORS config
- [ ] Phase 2 — Data models, REST API endpoints, College Scorecard integration, seed script
- [ ] Phase 3 — Frontend pages: search, college detail, comparison charts, admin panel
- [ ] Phase 4 — Mobile responsive layouts, comparison chart PNG export, `<head>` metadata

### Future Enhancements
- Swap SQLite → PostgreSQL for production (one-line ORM config change)
- Add proper authentication for the admin panel (e.g., NextAuth)
- iCal feed parser so colleges can self-submit events
- Deploy: backend on Railway or Render, frontend on Vercel

---

## Key Architectural Decisions

- **Admin panel auth** — Simple hardcoded passphrase for demo/portfolio scope. Replace with NextAuth before any public deployment.
- **Events sourcing** — Manual admin entry is the weakest point at scale. Flagged for iCal parser as a future enhancement.
- **College data** — College Scorecard API covers US institutions only. Manual entry supports any college worldwide.
- **Comparison charts** — Radar chart axes: acceptance rate, avg cost, enrollment, STEM program strength. Bar chart: tuition side-by-side.
