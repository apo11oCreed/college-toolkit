from __future__ import annotations

from pydantic import BaseModel


class SocialBase(BaseModel):
    platform: str
    url: str


class SocialCreate(SocialBase):
    college_id: int


class SocialUpdate(BaseModel):
    platform: str | None = None
    url: str | None = None


class SocialRead(SocialBase):
    id: int
    college_id: int

    model_config = {"from_attributes": True}
