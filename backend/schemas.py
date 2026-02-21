from datetime import datetime
from typing import List

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UploadResumeRequest(BaseModel):
    user: UserCreate
    resume_text: str = Field(..., min_length=50)


class ResumeAnalysisData(BaseModel):
    score: float
    extracted_skills: List[str]
    missing_skills: List[str]
    improvements: List[str]


class UploadResumeResponse(BaseModel):
    resume_id: int
    user_id: int
    analysis: ResumeAnalysisData


class ResumeScoreResponse(BaseModel):
    resume_id: int
    user_id: int
    score: float
    extracted_skills: List[str]
    missing_skills: List[str]
    created_at: datetime


class CareerRecommendationData(BaseModel):
    recommended_roles: List[str]
    roadmap: List[str]
    suggested_courses: List[str]


class CareerRecommendationResponse(BaseModel):
    recommendation_id: int
    user_id: int
    recommended_roles: List[str]
    roadmap: List[str]
    suggested_courses: List[str]
    created_at: datetime


class ChatRequest(BaseModel):
    user_id: int
    message: str = Field(..., min_length=2)


class ChatResponse(BaseModel):
    response: str
