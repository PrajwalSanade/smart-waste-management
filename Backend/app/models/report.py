from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, Annotated
from datetime import datetime
from pydantic.functional_validators import BeforeValidator
from bson import ObjectId

def objectid_to_str(v):
    if v is None:
        return None
    if isinstance(v, ObjectId):
        return str(v)
    return str(v)

# Converts MongoDB ObjectId to string
PyObjectId = Annotated[str, BeforeValidator(objectid_to_str)]

class GarbageReport(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    image_url: str
    latitude: float
    longitude: float
    detection_confidence: float
    status: str = "Pending"  # "Pending" or "Cleaned"
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    description: Optional[str] = None

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_schema_extra={
            "example": {
                "image_url": "https://example.com/images/garbage1.jpg",
                "latitude": 37.7749,
                "longitude": -122.4194,
                "detection_confidence": 0.89,
                "status": "Pending",
                "timestamp": "2023-10-24T12:00:00Z",
                "description": "Black garbage bag on the sidewalk"
            }
        }
    )

class GarbageReportCreate(BaseModel):
    image_url: str
    latitude: float
    longitude: float
    detection_confidence: float
    description: Optional[str] = None

class CleanVerificationRequest(BaseModel):
    before_image_url: str
    after_image_url: str
