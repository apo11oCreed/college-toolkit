from __future__ import annotations

from typing import Optional

from pydantic import BaseModel


class CollegeBase(BaseModel):
    name: str
    location: Optional[str] = None
    type: Optional[str] = None
    enrollment: Optional[int] = None
    acceptance_rate: Optional[float] = None
    avg_cost: Optional[int] = None
    scorecard_id: Optional[str] = None


class CollegeCreate(CollegeBase):
    pass


class CollegeUpdate(BaseModel):
    name: Optional[str] = None
    location: Optional[str] = None
    type: Optional[str] = None
    enrollment: Optional[int] = None
    acceptance_rate: Optional[float] = None
    avg_cost: Optional[int] = None
    scorecard_id: Optional[str] = None


class CollegeRead(CollegeBase):
    id: int

    model_config = {"from_attributes": True}
