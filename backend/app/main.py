import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
import app.models  # noqa: F401 — registers all ORM models with Base
from app.routers import colleges, events, faculty, socials

# Create all tables on startup (no-op if they already exist)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="College Toolkit API",
    version="0.1.0",
    description="REST API for the College Toolkit — college search, comparison, events, and faculty data.",
)

# ---------------------------------------------------------------------------
# CORS
# Allow origins are sourced from the environment so prod can tighten them.
# Default covers the local Next.js dev server.
# ---------------------------------------------------------------------------
raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000")
origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(colleges.router)
app.include_router(events.router)
app.include_router(faculty.router)
app.include_router(socials.router)


@app.get("/health", tags=["meta"])
def health_check():
    return {"status": "ok"}
