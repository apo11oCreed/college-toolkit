from __future__ import annotations

from datetime import date
from typing import Optional

from pydantic import BaseModel


class EventBase(BaseModel):
    title: str
    type: Optional[str] = None
    date: Optional[date] = None
    url: Optional[str] = None


class EventCreate(EventBase):
    college_id: int


class EventUpdate(BaseModel):
    title: Optional[str] = None
    type: Optional[str] = None
    date: Optional[date] = None
    url: Optional[str] = None


class EventRead(EventBase):
    id: int
    college_id: int

    model_config = {"from_attributes": True}
