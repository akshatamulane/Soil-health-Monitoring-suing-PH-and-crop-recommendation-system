from sqlalchemy.orm import Session
from app.models.recommendation import Recommendation  


def create_recommendation(db: Session, recommendation):
    db.add(recommendation)
    db.commit()
    db.refresh(recommendation)
    return recommendation

def list_recommendations_for_user(db: Session, user_id: int):
    return db.query(Recommendation).filter(
        Recommendation.user_id == user_id
    ).all()
