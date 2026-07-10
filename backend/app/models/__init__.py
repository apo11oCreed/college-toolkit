# Import all models here so Base.metadata.create_all() sees them.
from app.models.college import College
from app.models.event import Event
from app.models.faculty import Faculty
from app.models.social import Social

__all__ = ["College", "Event", "Faculty", "Social"]
