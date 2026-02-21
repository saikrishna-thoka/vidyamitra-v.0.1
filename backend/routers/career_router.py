import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db
from services.career_engine import CareerEngine
from services.gemini_service import GeminiService

router = APIRouter(tags=["Career"])


def get_career_engine() -> CareerEngine:
    return CareerEngine(GeminiService())


@router.get("/career-recommendation/{id}", response_model=schemas.CareerRecommendationResponse)
def get_career_recommendation(
    id: int,
    db: Session = Depends(get_db),
    engine: CareerEngine = Depends(get_career_engine),
):
    resume = db.query(models.Resume).filter(models.Resume.id == id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    existing = (
        db.query(models.CareerRecommendation)
        .filter(models.CareerRecommendation.user_id == resume.user_id)
        .order_by(models.CareerRecommendation.created_at.desc())
        .first()
    )
    if existing:
        return schemas.CareerRecommendationResponse(
            recommendation_id=existing.id,
            user_id=existing.user_id,
            recommended_roles=json.loads(existing.recommended_roles),
            roadmap=json.loads(existing.roadmap),
            suggested_courses=json.loads(existing.suggested_courses),
            created_at=existing.created_at,
        )

    try:
        recommendation = engine.build_recommendation(
            extracted_skills=json.loads(resume.extracted_skills),
            missing_skills=json.loads(resume.missing_skills),
        )

        entity = models.CareerRecommendation(
            user_id=resume.user_id,
            recommended_roles=json.dumps(recommendation["recommended_roles"]),
            roadmap=json.dumps(recommendation["roadmap"]),
            suggested_courses=json.dumps(recommendation["suggested_courses"]),
        )
        db.add(entity)
        db.commit()
        db.refresh(entity)

        return schemas.CareerRecommendationResponse(
            recommendation_id=entity.id,
            user_id=entity.user_id,
            recommended_roles=recommendation["recommended_roles"],
            roadmap=recommendation["roadmap"],
            suggested_courses=recommendation["suggested_courses"],
            created_at=entity.created_at,
        )
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Career recommendation failed: {str(exc)}") from exc
