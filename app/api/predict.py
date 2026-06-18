from fastapi import APIRouter, UploadFile, File, HTTPException
from app.core import model_loader, solutions
from app.schemas.schemas import PredictionResponse
import io

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
async def predict_image(file: UploadFile = File(...)):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File uploaded is not an image.")
    
    try:
        # Read image bytes
        contents = await file.read()
        
        # Get prediction
        class_name, confidence, all_preds = model_loader.predict(contents)
        
        # Get matching solution
        solution_data = solutions.get_solution(class_name)
        
        return {
            "class_name": class_name,
            "confidence": confidence,
            "status": solution_data["status"],
            "solution": solution_data["solution"],
            "severity": solution_data["severity"],
            "all_predictions": all_preds
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"[ERROR] Prediction API Error: {e}")
        raise HTTPException(status_code=500, detail=f"Internal server error during prediction: {str(e)}")
