from sqlalchemy import Column, Float, Integer, String
from sqlalchemy.orm import relationship

from app.database import Base


class College(Base):
    __tablename__ = "colleges"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    location = Column(String, nullable=True)           # "City, State"
    type = Column(String, nullable=True)               # "public" | "private" | "community"
    enrollment = Column(Integer, nullable=True)
    acceptance_rate = Column(Float, nullable=True)     # 0.0 – 1.0
    avg_cost = Column(Integer, nullable=True)          # annual cost in USD
    scorecard_id = Column(String, nullable=True, unique=True)  # data.gov unit ID

    events = relationship("Event", back_populates="college", cascade="all, delete-orphan")
    faculty = relationship("Faculty", back_populates="college", cascade="all, delete-orphan")
    socials = relationship("Social", back_populates="college", cascade="all, delete-orphan")
