from pydantic import BaseModel
from typing import List


class LearningPreferences(BaseModel):
    fewer_words: bool
    smaller_steps: bool
    visual_explanation: bool
    more_examples: bool
    preserve_full_detail: bool


class AdaptationRequest(BaseModel):
    assignment: str
    preferences: LearningPreferences


class AdaptationResponse(BaseModel):
    objective: str
    first_action: str
    steps: List[str]
    estimated_time: List[str]
    materials: List[str]
    key_vocabulary: List[str]
    checklist: List[str]