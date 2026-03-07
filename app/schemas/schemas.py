from pydantic import BaseModel
from typing import List, Dict, Optional

class SolutionInfo(BaseModel):
    disease_class: str
    status: str
    solution: str
    severity: str

class PredictionDetail(BaseModel):
    class_name: str
    probability: float

class PredictionResponse(BaseModel):
    class_name: str
    confidence: float
    status: str
    solution: str
    severity: str
    all_predictions: List[PredictionDetail]

class ChatMessage(BaseModel):
    role: str     # "user" or "model"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []

class ChatResponse(BaseModel):
    response: str
