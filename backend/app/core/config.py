# old ❌
# from pydantic import BaseSettings

# new ✅
from pydantic_settings import BaseSettings


class Settings:
    DATABASE_URL: str = "sqlite:///./smartfarming.db"
    JWT_SECRET: str = "mysecret"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30


# Create a single instance to import elsewhere
settings = Settings()
