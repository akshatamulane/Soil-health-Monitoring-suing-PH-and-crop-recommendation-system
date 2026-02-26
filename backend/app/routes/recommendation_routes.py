from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.recommendation import Recommendation

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])

@router.get("/{user_id}")
def get_user_recommendations(user_id: int, db: Session = Depends(get_db)):
    return db.query(Recommendation).filter(
        Recommendation.user_id == user_id
    ).all()