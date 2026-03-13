from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "Smart Garbage Detection API"
    VERSION: str = "1.0.0"
    MONGODB_URI: str = "mongodb://localhost:27017"
    MONGO_URI: Optional[str] = None  # Alias for MONGODB_URI
    DATABASE_NAME: str = "smart_garbage_db"
    DB_NAME: Optional[str] = None  # Alias for DATABASE_NAME
    UPLOAD_DIR: str = "uploads"
    PORT: int = 8000

    class Config:
        env_file = ".env"
        extra = "ignore"

    @property
    def effective_mongo_uri(self) -> str:
        return self.MONGO_URI or self.MONGODB_URI

    @property
    def effective_db_name(self) -> str:
        return self.DB_NAME or self.DATABASE_NAME

settings = Settings()
