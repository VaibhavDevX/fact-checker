from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.core.database import Base


class FactCheck(Base):
    __tablename__ = "fact_checks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    query = Column(String)
    verdict = Column(String)
    confidence = Column(Float)
