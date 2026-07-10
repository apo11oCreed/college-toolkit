from typing import Any, Dict, List

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.college import College
from app.schemas.college import CollegeCreate, CollegeRead, CollegeUpdate
from app.services import scorecard

router = APIRouter(prefix="/colleges", tags=["colleges"])


@router.get("/search", response_model=List[Dict[str, Any]], tags=["colleges"])
def search_scorecard(
    q: str = Query(..., min_length=2, description="College name to search"),
    limit: int = Query(10, ge=1, le=25),
):
    """Search the College Scorecard API by name. Results are not persisted."""
    try:
        return scorecard.search_colleges(name=q, per_page=limit)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception:
        raise HTTPException(status_code=502, detail="College Scorecard API unavailable")


@router.get("/", response_model=List[CollegeRead])
def list_colleges(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(College).offset(skip).limit(limit).all()


@router.post("/", response_model=CollegeRead, status_code=status.HTTP_201_CREATED)
def create_college(payload: CollegeCreate, db: Session = Depends(get_db)):
    college = College(**payload.model_dump())
    db.add(college)
    db.commit()
    db.refresh(college)
    return college


@router.get("/{college_id}", response_model=CollegeRead)
def get_college(college_id: int, db: Session = Depends(get_db)):
    college = db.get(College, college_id)
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    return college


@router.patch("/{college_id}", response_model=CollegeRead)
def update_college(college_id: int, payload: CollegeUpdate, db: Session = Depends(get_db)):
    college = db.get(College, college_id)
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(college, field, value)
    db.commit()
    db.refresh(college)
    return college


@router.delete("/{college_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_college(college_id: int, db: Session = Depends(get_db)):
    college = db.get(College, college_id)
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    db.delete(college)
    db.commit()
