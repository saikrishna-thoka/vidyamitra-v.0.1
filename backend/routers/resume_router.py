import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db
from services.gemini_service import GeminiService
from services.resume_analyzer import ResumeAnalyzer

router = APIRouter(tags=["Resume"])


def get_resume_analyzer() -> ResumeAnalyzer:
    return ResumeAnalyzer(GeminiService())


@router.post("/upload-resume", response_model=schemas.UploadResumeResponse)
def upload_resume(
    payload: schemas.UploadResumeRequest,
    db: Session = Depends(get_db),
    analyzer: ResumeAnalyzer = Depends(get_resume_analyzer),
):
    try:
        user = db.query(models.User).filter(models.User.email == payload.user.email).first()
        if not user:
            user = models.User(name=payload.user.name, email=payload.user.email)
            db.add(user)
            db.flush()

        analysis = analyzer.analyze_resume(payload.resume_text)

        resume = models.Resume(
            user_id=user.id,
            resume_text=payload.resume_text,
            score=float(analysis["score"]),
            extracted_skills=json.dumps(analysis["extracted_skills"]),
            missing_skills=json.dumps(analysis["missing_skills"]),
        )
        db.add(resume)
        db.commit()
        db.refresh(resume)

        return schemas.UploadResumeResponse(
            resume_id=resume.id,
            user_id=user.id,
            analysis=schemas.ResumeAnalysisData(**analysis),
        )
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Resume upload failed: {str(exc)}") from exc


@router.get("/resume-score/{id}", response_model=schemas.ResumeScoreResponse)
def get_resume_score(id: int, db: Session = Depends(get_db)):
    resume = db.query(models.Resume).filter(models.Resume.id == id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    return schemas.ResumeScoreResponse(
        resume_id=resume.id,
        user_id=resume.user_id,
        score=resume.score,
        extracted_skills=json.loads(resume.extracted_skills),
        missing_skills=json.loads(resume.missing_skills),
        created_at=resume.created_at,
    )
