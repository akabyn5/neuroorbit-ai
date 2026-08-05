from typing import List

from pydantic import BaseModel


class LearningPreferences(BaseModel):
    fewer_words: bool = False
    smaller_steps: bool = False
    more_examples: bool = False
    visual_explanation: bool = False


class AdaptationRequest(BaseModel):
    lesson_text: str
    preferences: LearningPreferences


class AdaptationResponse(BaseModel):
    objective: str
    simplified_requirements: List[str]
    first_action: str
    steps: List[str]
    checklist: List[str]