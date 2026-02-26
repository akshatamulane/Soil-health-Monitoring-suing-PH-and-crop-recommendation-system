from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.recommendation import Recommendation
from pydantic import BaseModel
import random

router = APIRouter(prefix="/predict", tags=["Prediction"])

class PredictionInput(BaseModel):
    user_id: int
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

@router.post("/")
def predict_crop(data: PredictionInput, db: Session = Depends(get_db)):

    # Dummy logic (replace with ML model)
    crops = ["Rice", "Wheat", "Maize", "Cotton", "Sugarcane"]
    predicted_crop = random.choice(crops)

    # Save to DB
    recommendation = Recommendation(
        user_id=data.user_id,
        nitrogen=data.nitrogen,
        phosphorus=data.phosphorus,
        potassium=data.potassium,
        temperature=data.temperature,
        humidity=data.humidity,
        ph=data.ph,
        rainfall=data.rainfall,
        crop=predicted_crop
    )

    db.add(recommendation)
    db.commit()
    db.refresh(recommendation)

    return {
        "recommended_crops": random.sample(crops, 3)
    }