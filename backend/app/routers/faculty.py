from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.college import College
from app.models.faculty import Faculty
from app.schemas.faculty import FacultyCreate, FacultyRead, FacultyUpdate

router = APIRouter(prefix="/colleges/{college_id}/faculty", tags=["faculty"])


def _get_college_or_404(college_id: int, db: Session) -> College:
    college = db.get(College, college_id)
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    return college


@router.get("/", response_model=List[FacultyRead])
def list_faculty(college_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    return db.query(Faculty).filter(Faculty.college_id == college_id).all()


@router.post("/", response_model=FacultyRead, status_code=status.HTTP_201_CREATED)
def create_faculty(college_id: int, payload: FacultyCreate, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    member = Faculty(**payload.model_dump(), college_id=college_id)
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


@router.get("/{faculty_id}", response_model=FacultyRead)
def get_faculty(college_id: int, faculty_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    member = db.query(Faculty).filter(Faculty.id == faculty_id, Faculty.college_id == college_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Faculty member not found")
    return member


@router.patch("/{faculty_id}", response_model=FacultyRead)
def update_faculty(college_id: int, faculty_id: int, payload: FacultyUpdate, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    member = db.query(Faculty).filter(Faculty.id == faculty_id, Faculty.college_id == college_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Faculty member not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(member, field, value)
    db.commit()
    db.refresh(member)
    return member


@router.delete("/{faculty_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_faculty(college_id: int, faculty_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    member = db.query(Faculty).filter(Faculty.id == faculty_id, Faculty.college_id == college_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Faculty member not found")
    db.delete(member)
    db.commit()
