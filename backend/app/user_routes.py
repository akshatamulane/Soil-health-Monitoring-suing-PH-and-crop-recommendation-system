from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.ml.crop_model_v1 import crop_recommendation


router = APIRouter()

# In-memory "database"
users_db = {}

class UserAuth(BaseModel):
    username: str
    password: str

@router.post("/register")
def register(data: UserAuth):
    if data.username in users_db:
        raise HTTPException(status_code=400, detail="User already exists")
    users_db[data.username] = data.password
    return {"message": "User registered successfully ✅"}

@router.post("/login")
def login(data: UserAuth):
    user_pass = users_db.get(data.username)
    if not user_pass or user_pass != data.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"access_token": f"fake-jwt-token-{data.username}", "token_type": "bearer"}



