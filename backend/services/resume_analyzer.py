from typing import Any, Dict

from services.gemini_service import GeminiService


class ResumeAnalyzer:
    def __init__(self, gemini_service: GeminiService) -> None:
        self.gemini_service = gemini_service

    def analyze_resume(self, resume_text: str) -> Dict[str, Any]:
        prompt = f"""
You are an expert ATS resume reviewer.
Analyze the resume and return strict JSON with this schema:
{{
  "score": number,
  "extracted_skills": [string],
  "missing_skills": [string],
  "improvements": [string]
}}
Rules:
- score must be between 0 and 100.
- extracted_skills: concrete technical + soft skills.
- missing_skills: relevant high-impact skills missing.
- improvements: actionable bullet points.
Resume:
{resume_text}
"""
        analysis = self.gemini_service.generate_json(prompt)

        score = float(analysis.get("score", 0))
        analysis["score"] = max(0, min(100, score))
        analysis["extracted_skills"] = analysis.get("extracted_skills", [])
        analysis["missing_skills"] = analysis.get("missing_skills", [])
        analysis["improvements"] = analysis.get("improvements", [])

        return analysis
