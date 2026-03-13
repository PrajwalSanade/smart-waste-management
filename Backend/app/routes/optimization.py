from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from app.services.route import optimize_route

router = APIRouter(prefix="/api", tags=["Optimization"])

class Coordinates(BaseModel):
    id: str
    latitude: float
    longitude: float

class RouteOptimizationRequest(BaseModel):
    locations: List[Coordinates]

@router.post("/optimize-route")
async def get_optimized_route(request: RouteOptimizationRequest):
    """
    Calculate an optimized route for a list of garbage coordinates.
    """
    locations_dict = [loc.model_dump() for loc in request.locations]
    result = optimize_route(locations_dict)
    return result
