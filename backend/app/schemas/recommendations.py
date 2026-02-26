from pydantic import BaseModel
from datetime import datetime

class RecommendationCreate(BaseModel):
    user_id: int
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float
    crop: str

class RecommendationResponse(RecommendationCreate):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True