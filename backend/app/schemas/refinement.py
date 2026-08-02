from pydantic import BaseModel
from typing import List


class RefinementRequest(BaseModel):
    current_steps: List[str]
    feedback: str


class RefinementResponse(BaseModel):
    first_action: str
    steps: List[str]
    checklist: List[str]