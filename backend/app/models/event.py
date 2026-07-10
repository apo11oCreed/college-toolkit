from sqlalchemy import Column, Date, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.database import Base


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    college_id = Column(Integer, ForeignKey("colleges.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String, nullable=False)
    type = Column(String, nullable=True)    # "open_house" | "info_session" | "tour" | "other"
    date = Column(Date, nullable=True)
    url = Column(String, nullable=True)

    college = relationship("College", back_populates="events")
