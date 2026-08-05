from typing import List

from pydantic import BaseModel


class MissionPath(BaseModel):
    objective: str
    simplified_requirements: List[str]
    first_action: str
    steps: List[str]
    checklist: List[str]