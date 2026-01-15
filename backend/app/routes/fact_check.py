from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.fact_check import FactCheck
from app.schemas.fact_check_schema import FactCheckRequest
from app.models.user import User

router = APIRouter(
    prefix="/api/fact-check",
    tags=["Fact Check"]
)

@router.post("/")
def fact_check(
    data: FactCheckRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    fact = FactCheck(
        user_id=current_user.id,
        query=data.query,
        verdict="TRUE",
        confidence=92.0
    )
    db.add(fact)
    db.commit()
    db.refresh(fact)

    return {
        "query": fact.query,
        "verdict": fact.verdict,
        "confidence": fact.confidence
    }
