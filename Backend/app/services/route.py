from typing import List, Dict, Any
import math

def calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    # Haversine formula for distance between 2 coordinates (in km)
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) * math.sin(dlat / 2) +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlon / 2) * math.sin(dlon / 2))
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

def optimize_route(locations: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Very basic Nearest Neighbor logic to sort the locations into a route.
    """
    if not locations:
        return {"route": [], "total_distance_km": 0.0}

    unvisited = locations.copy()
    current_location = unvisited.pop(0)
    optimized_route = [current_location]
    total_distance = 0.0
    
    while unvisited:
        nearest_idx = 0
        min_dist = float("inf")
        
        for idx, loc in enumerate(unvisited):
            dist = calculate_distance(
                current_location["latitude"], current_location["longitude"],
                loc["latitude"], loc["longitude"]
            )
            if dist < min_dist:
                min_dist = dist
                nearest_idx = idx
                
        next_location = unvisited.pop(nearest_idx)
        total_distance += min_dist
        optimized_route.append(next_location)
        current_location = next_location

    return {
        "route": optimized_route,
        "total_distance_km": round(total_distance, 2)
    }
