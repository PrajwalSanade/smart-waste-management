from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from typing import List, Optional
from datetime import datetime
from app.database import get_database
from app.models.report import GarbageReport
from app.services.vision import detect_garbage
import json

router = APIRouter(prefix="/api", tags=["Reports"])

@router.post("/report-garbage", response_model=GarbageReport)
async def report_garbage(
    file: UploadFile = File(...),
    latitude: float = Form(...),
    longitude: float = Form(...),
    description: Optional[str] = Form(None)
):
    """
    Upload an image, detect garbage, and save the report with coordinates to MongoDB.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File provided is not an image.")
    
    # 1. Detect garbage
    contents = await file.read()
    detection_result, image_url = await detect_garbage(contents)
    
    # In a real app we might reject if not detected, but for a demo we might want to accept 
    # to show pins, or reject. Let's just create it anyway if we are forcing detection.
    # Currently simulation forces detection=True.
    if not detection_result["detected"]:
        raise HTTPException(status_code=400, detail="No garbage detected in the image.")
    
    # 2. Save report to DB
    db = get_database()
    report_dict = {
        "image_url": image_url,
        "latitude": latitude,
        "longitude": longitude,
        "detection_confidence": detection_result["confidence"],
        "status": "Pending",
        "description": description,
        "timestamp": datetime.utcnow()
    }
    
    new_report = await db["reports"].insert_one(report_dict)
    created_report = await db["reports"].find_one({"_id": new_report.inserted_id})
    return created_report

@router.get("/reports", response_model=List[GarbageReport])
async def get_all_reports():
    """
    Fetch all garbage reports with coordinates and status.
    """
    db = get_database()
    cursor = db["reports"].find()
    reports = await cursor.to_list(length=100)
    return reports
