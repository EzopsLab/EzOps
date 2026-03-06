from datetime import datetime
from sqlalchemy import Column, String, Boolean, Integer, DateTime, func
from app.db.database import Base


class Device(Base):
    __tablename__ = "Device"

    device_id = Column(String, primary_key=True)
    device_secret = Column(String, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
