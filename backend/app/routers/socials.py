from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.college import College
from app.models.social import Social
from app.schemas.social import SocialCreate, SocialRead, SocialUpdate

router = APIRouter(prefix="/colleges/{college_id}/socials", tags=["socials"])


def _get_college_or_404(college_id: int, db: Session) -> College:
    college = db.get(College, college_id)
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    return college


@router.get("/", response_model=List[SocialRead])
def list_socials(college_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    return db.query(Social).filter(Social.college_id == college_id).all()


@router.post("/", response_model=SocialRead, status_code=status.HTTP_201_CREATED)
def create_social(college_id: int, payload: SocialCreate, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    social = Social(**payload.model_dump(), college_id=college_id)
    db.add(social)
    db.commit()
    db.refresh(social)
    return social


@router.patch("/{social_id}", response_model=SocialRead)
def update_social(college_id: int, social_id: int, payload: SocialUpdate, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    social = db.query(Social).filter(Social.id == social_id, Social.college_id == college_id).first()
    if not social:
        raise HTTPException(status_code=404, detail="Social link not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(social, field, value)
    db.commit()
    db.refresh(social)
    return social


@router.delete("/{social_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_social(college_id: int, social_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    social = db.query(Social).filter(Social.id == social_id, Social.college_id == college_id).first()
    if not social:
        raise HTTPException(status_code=404, detail="Social link not found")
    db.delete(social)
    db.commit()
