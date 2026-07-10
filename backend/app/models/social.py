from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.database import Base


class Social(Base):
    __tablename__ = "socials"

    id = Column(Integer, primary_key=True, index=True)
    college_id = Column(Integer, ForeignKey("colleges.id", ondelete="CASCADE"), nullable=False, index=True)
    platform = Column(String, nullable=False)   # "twitter" | "instagram" | "linkedin" | etc.
    url = Column(String, nullable=False)

    college = relationship("College", back_populates="socials")
