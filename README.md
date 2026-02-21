# KAUTILYA - AI Career Planning & Resume Mentor

KAUTILYA is a hackathon-ready full-stack platform for resume analysis, skill-gap detection, career recommendations, learning roadmap generation, and AI chat mentoring.

## Tech Stack
- Frontend: Angular 17 (standalone components)
- Backend: FastAPI + SQLAlchemy
- Database: PostgreSQL
- AI: Google Gemini (`google-generativeai`)

## Quick Start
### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Endpoints
- POST /upload-resume
- GET /resume-score/{id}
- GET /career-recommendation/{id}
- POST /chat
