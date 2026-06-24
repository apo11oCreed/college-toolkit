# College Toolkit

A college search and comparison web application for students exploring STEM/engineering programs.

## Features

- **Search & Filter** — Find colleges by name, state, type, and enrollment size
- **College Detail Page** — Stats, open house/deadline calendar, key faculty with contact info, social media links
- **Comparison View** — Select 2–4 colleges and compare via radar and bar charts
- **Admin Panel** — Simple CRUD interface to manage events, faculty, and social links per college
- **College Scorecard Integration** — Seed base data (acceptance rate, cost, enrollment, STEM flags) from the free federal API

### Social Media Platforms Supported
LinkedIn · Instagram · Facebook · X · Discord · Bluesky · Mastodon

---

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js 20+
- A free College Scorecard API key from [api.data.gov](https://api.data.gov/signup/)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # Add your College Scorecard API key
uvicorn app.main:app --reload
```

API docs available at `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App available at `http://localhost:3000`

### Docker (both services)

```bash
docker-compose up
```

### Seed College Data

```bash
cd backend
python seed.py
```

Imports ~20 top STEM/engineering schools from the College Scorecard API.

---

## Data Sources

- **[College Scorecard API](https://collegescorecard.ed.gov/data/documentation/)** — US Dept of Education, free, covers acceptance rate, cost, enrollment, STEM program flags
- **Admin-entered data** — Events (open houses, deadlines), faculty contact info, social media links

---

## Admin Panel

The admin panel at `/admin` is protected by a simple passphrase (demo-grade). It provides CRUD forms for:

- College events (open houses, application deadlines, campus tours)
- Faculty directory entries with department, email, and phone
- Social media links per college
- "Import from Scorecard" button to pull base stats for any college by name

---

> For architecture decisions, project structure, tech stack rationale, and development roadmap see [.github/prompts/plan-collegeToolkit.prompt.md](.github/prompts/plan-collegeToolkit.prompt.md).
