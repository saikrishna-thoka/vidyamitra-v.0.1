from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from config import get_settings
from database import engine
from routers import career_router, chat_router, resume_router

settings = get_settings()

app = FastAPI(
    title="KAUTILYA API",
    description="AI-powered Career Planning & Resume Mentor",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

app.include_router(resume_router.router)
app.include_router(career_router.router)
app.include_router(chat_router.router)


@app.get("/")
def health_check():
    return {"status": "ok", "service": "KAUTILYA API"}
