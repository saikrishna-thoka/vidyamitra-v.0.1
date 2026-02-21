from fastapi import APIRouter, Depends, HTTPException

import schemas
from services.gemini_service import GeminiService

router = APIRouter(tags=["Chat"])


def get_gemini_service() -> GeminiService:
    return GeminiService()


@router.post("/chat", response_model=schemas.ChatResponse)
def chat(payload: schemas.ChatRequest, gemini: GeminiService = Depends(get_gemini_service)):
    try:
        prompt = f"""
You are KAUTILYA, an AI Career Mentor.
User ID: {payload.user_id}
User message: {payload.message}
Provide concise, practical career guidance with next action steps.
Return JSON: {{"response": "string"}}
"""
        data = gemini.generate_json(prompt)
        response = data.get("response", "Please share more details about your goal.")
        return schemas.ChatResponse(response=response)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(exc)}") from exc
