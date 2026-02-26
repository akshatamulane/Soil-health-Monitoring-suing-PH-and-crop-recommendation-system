from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime

from app.schemas.reading import ReadingIn
from app.database import get_db
from app.core.dependencies import get_current_user

from app.crud.reading import create_reading, list_readings_for_user
from app.models.recommendation import Recommendation
from app.services.predict_service import predict_crop_from_reading


router = APIRouter(
    prefix="/readings",
    tags=["Readings"]
)


# ------------------------------------------------------
# Add new reading + generate recommendation
# ------------------------------------------------------
@router.post("/")
def add_reading(
    data: ReadingIn,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    user_id = int(user["sub"])

    payload = data.model_dump()
    payload["timestamp"] = datetime.utcnow()

    # 1️⃣ Save reading
    reading = create_reading(db, user_id, payload)

    # 2️⃣ Predict crop using ML service
    prediction = predict_crop_from_reading(payload)

    # 3️⃣ Save recommendation
    new_recommendation = Recommendation(
    user_id=user_id,
    reading_id=reading.id,
    recommended_crop=prediction  # ✅ correct field name
)


    db.add(new_recommendation)
    db.commit()

    return {
        "message": "Reading stored successfully",
        "recommended_crop": prediction
    }


# ------------------------------------------------------
# Get readings for logged-in user
# ------------------------------------------------------
@router.get("/")
def get_readings(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    user_id = int(user["sub"])

    readings = list_readings_for_user(db, user_id)

    return {
        "count": len(readings),
        "data": readings
    }


# ------------------------------------------------------
# Helper: Get latest reading
# ------------------------------------------------------
def get_latest_reading(db: Session, user_id: int):
    readings = list_readings_for_user(db, user_id, limit=1)
    return readings[0] if readings else None


