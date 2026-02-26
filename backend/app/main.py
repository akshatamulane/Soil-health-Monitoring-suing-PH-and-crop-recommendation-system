from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app.models import user, reading, recommendation

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Farming Backend")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.routes.auth_routes import router as auth_router
from app.routes.reading_routes import router as reading_router
from app.routes.recommendation_routes import router as recommendation_router
from app.routes import predict

app.include_router(predict.router)
app.include_router(auth_router)
app.include_router(reading_router)
app.include_router(recommendation_router)

@app.get("/")
def root():
    return {"message": "Smart Farming API is running 🚀"}



