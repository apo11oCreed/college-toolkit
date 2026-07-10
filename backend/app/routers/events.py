from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.college import College
from app.models.event import Event
from app.schemas.event import EventCreate, EventRead, EventUpdate

router = APIRouter(prefix="/colleges/{college_id}/events", tags=["events"])


def _get_college_or_404(college_id: int, db: Session) -> College:
    college = db.get(College, college_id)
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    return college


@router.get("/", response_model=List[EventRead])
def list_events(college_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    return db.query(Event).filter(Event.college_id == college_id).all()


@router.post("/", response_model=EventRead, status_code=status.HTTP_201_CREATED)
def create_event(college_id: int, payload: EventCreate, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    event = Event(**payload.model_dump(), college_id=college_id)
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.get("/{event_id}", response_model=EventRead)
def get_event(college_id: int, event_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    event = db.query(Event).filter(Event.id == event_id, Event.college_id == college_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event


@router.patch("/{event_id}", response_model=EventRead)
def update_event(college_id: int, event_id: int, payload: EventUpdate, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    event = db.query(Event).filter(Event.id == event_id, Event.college_id == college_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(event, field, value)
    db.commit()
    db.refresh(event)
    return event


@router.delete("/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_event(college_id: int, event_id: int, db: Session = Depends(get_db)):
    _get_college_or_404(college_id, db)
    event = db.query(Event).filter(Event.id == event_id, Event.college_id == college_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    db.delete(event)
    db.commit()
