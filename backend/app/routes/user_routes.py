from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel
from app.ml.model import model




router = APIRouter()

users_db = {}

class RegisterRequest(BaseModel):
    username: str
    password: str

@router.post("/register")
def register(data: RegisterRequest):
    if data.username in users_db:
        raise HTTPException(status_code=400, detail="User already exists")
    users_db[data.username] = data.password
    return {"message": "User registered successfully"}

@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user_pass = users_db.get(form_data.username)
    if not user_pass or user_pass != form_data.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"access_token": f"fake-jwt-token-{form_data.username}", "token_type": "bearer"}

