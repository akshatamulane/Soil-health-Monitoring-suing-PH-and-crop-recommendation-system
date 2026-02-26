import os
from dotenv import load_dotenv
from sqlalchemy import engine_from_config, pool
from logging.config import fileConfig
from alembic import context

# load env
load_dotenv()

from app.database import Base  # import your models' Base
import app.models  # make sure models are imported so Alembic "sees" them

# this is the Alembic Config object
config = context.config

# Use DATABASE_URL from .env
config.set_main_option("sqlalchemy.url", os.getenv("DATABASE_URL", "sqlite:///./app.db"))

# Setup logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata
