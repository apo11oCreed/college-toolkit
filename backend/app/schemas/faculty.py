from __future__ import annotations

from typing import Optional

from pydantic import BaseModel


class FacultyBase(BaseModel):
    name: str
    title: Optional[str] = None
    dept: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None


class FacultyCreate(FacultyBase):
    college_id: int


class FacultyUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    dept: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None


class FacultyRead(FacultyBase):
    id: int
    college_id: int

    model_config = {"from_attributes": True}
