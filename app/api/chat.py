from fastapi import APIRouter, HTTPException
from app.core import chatbot, solutions
from app.schemas.schemas import ChatRequest, ChatResponse, SolutionInfo
from typing import List

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def chat_with_agri_ai(request: ChatRequest):
    try:
        history = [{"role": m.role, "content": m.content} for m in request.history]
        response_text = chatbot.chat(request.message, history)
        return {"response": response_text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/diseases", response_model=List[SolutionInfo])
async def list_diseases():
    try:
        return solutions.get_all_diseases()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
