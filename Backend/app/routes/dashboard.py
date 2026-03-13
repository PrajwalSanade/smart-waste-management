from fastapi import APIRouter
from app.database import get_database
from datetime import datetime, timedelta
from typing import List
from app.models.report import GarbageReport

router = APIRouter(prefix="/api", tags=["Dashboard"])

@router.get("/dashboard")
async def get_dashboard_stats():
    """
    Calculate summary statistics for the dashboard.
    """
    db = get_database()
    
    total_reports = await db["reports"].count_documents({})
    pending_reports = await db["reports"].count_documents({"status": "Pending"})
    cleaned_reports = await db["reports"].count_documents({"status": "Cleaned"})
    
    # Cleanliness score (simple metric)
    cleanliness_score = 100
    if total_reports > 0:
        cleanliness_score = int((cleaned_reports / total_reports) * 100)
    
    # Check for alerts (pending > 48 hours)
    forty_eight_hours_ago = datetime.utcnow() - timedelta(hours=48)
    alerts = await db["reports"].count_documents({
        "status": "Pending",
        "timestamp": {"$lte": forty_eight_hours_ago}
    })
    
    return {
        "total_reports": total_reports,
        "pending_reports": pending_reports,
        "cleaned_reports": cleaned_reports,
        "cleanliness_score": cleanliness_score,
        "active_alerts": alerts
    }

@router.get("/alerts", response_model=List[GarbageReport])
async def get_alerts():
    """
    Fetch all reports that are pending and over 48 hours old.
    """
    db = get_database()
    forty_eight_hours_ago = datetime.utcnow() - timedelta(hours=48)
    cursor = db["reports"].find({
        "status": "Pending",
        "timestamp": {"$lte": forty_eight_hours_ago}
    })
    alerts = await cursor.to_list(length=100)
    return alerts
