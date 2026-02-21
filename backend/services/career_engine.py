from typing import Any, Dict, List

from services.gemini_service import GeminiService


class CareerEngine:
    def __init__(self, gemini_service: GeminiService) -> None:
        self.gemini_service = gemini_service

    def build_recommendation(self, extracted_skills: List[str], missing_skills: List[str]) -> Dict[str, Any]:
        prompt = f"""
You are a senior career strategist.
Given extracted skills and missing skills, return strict JSON:
{{
  "recommended_roles": [string],
  "roadmap": [string],
  "suggested_courses": [string]
}}
Rules:
- Recommend 3-5 roles.
- roadmap must be a 3-6 month weekly plan summary.
- suggested_courses should include certifications/tools.
Extracted skills: {extracted_skills}
Missing skills: {missing_skills}
"""
        recommendation = self.gemini_service.generate_json(prompt)
        recommendation["recommended_roles"] = recommendation.get("recommended_roles", [])
        recommendation["roadmap"] = recommendation.get("roadmap", [])
        recommendation["suggested_courses"] = recommendation.get("suggested_courses", [])
        return recommendation
