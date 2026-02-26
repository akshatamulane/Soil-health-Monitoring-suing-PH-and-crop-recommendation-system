from sqlalchemy.orm import Session
from app.models.reading import Reading

def create_reading(db: Session, user_id: int, data: dict):
    reading = Reading(user_id=user_id, **data)
    db.add(reading)
    db.commit()
    db.refresh(reading)
    return reading

def list_readings_for_user(db: Session, user_id: int, limit: int = 20):
    return (
        db.query(Reading)
        .filter(Reading.user_id == user_id)
        .order_by(Reading.timestamp.desc())
        .limit(limit)
        .all()
    )

