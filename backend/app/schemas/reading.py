from pydantic import BaseModel
from datetime import datetime

class ReadingIn(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

class ReadingOut(ReadingIn):
    id: int
    user_id: int
    timestamp: datetime

    class Config:
        from_attributes = True
