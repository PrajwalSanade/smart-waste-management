from fastapi import APIRouter, File, UploadFile, HTTPException
from app.services.vision import detect_garbage

router = APIRouter(prefix="/api", tags=["Detection"])

@router.post("/detect-garbage")
async def detect_garbage_endpoint(file: UploadFile = File(...)):
    """
    Upload an image to detect garbage and return bounding boxes and confidence score.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File provided is not an image.")
    
    try:
        contents = await file.read()
        detection_result, image_url = await detect_garbage(contents)
        
        return {
            "success": True,
            "detection": detection_result,
            "image_url": image_url
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")
