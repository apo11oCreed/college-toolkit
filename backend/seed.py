"""
Seed script — populates the database with colleges fetched from the
College Scorecard API.

Usage (from inside the container or with deps installed):
    python seed.py

Requires SCORECARD_API_KEY to be set in the environment / .env file.
"""
import sys
from dotenv import load_dotenv

load_dotenv()

from app.database import Base, SessionLocal, engine  # noqa: E402
import app.models  # noqa: F401, E402 — registers models with Base
from app.models.college import College  # noqa: E402
from app.services.scorecard import search_colleges  # noqa: E402

# Colleges to seed — extend this list freely
SEED_QUERIES = [
    "Massachusetts Institute of Technology",
    "Stanford University",
    "Harvard University",
    "University of California Berkeley",
    "Carnegie Mellon University",
    "Georgia Institute of Technology",
    "University of Michigan",
    "California Institute of Technology",
    "Princeton University",
    "University of Texas Austin",
]


def seed() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    inserted = 0
    skipped = 0

    try:
        for query in SEED_QUERIES:
            results = search_colleges(name=query, per_page=1)
            if not results:
                print(f"  [skip] no results for '{query}'")
                skipped += 1
                continue

            data = results[0]
            scorecard_id = data.get("scorecard_id")

            # Skip if already in DB
            if scorecard_id and db.query(College).filter_by(scorecard_id=scorecard_id).first():
                print(f"  [skip] already exists: {data['name']}")
                skipped += 1
                continue

            college = College(**data)
            db.add(college)
            db.commit()
            db.refresh(college)
            print(f"  [ok]   inserted: {college.name} (id={college.id})")
            inserted += 1

    except Exception as exc:
        db.rollback()
        print(f"\nSeed failed: {exc}", file=sys.stderr)
        sys.exit(1)
    finally:
        db.close()

    print(f"\nDone — {inserted} inserted, {skipped} skipped.")


if __name__ == "__main__":
    seed()
