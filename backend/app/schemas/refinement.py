from typing import Literal

from pydantic import BaseModel

from .mission import MissionPath


class RefinementRequest(BaseModel):
    current_path: MissionPath
    refinement: Literal[
        "smaller_first_step",
        "fewer_words",
        "show_example",
        "explain_differently",
    ]


class RefinementResponse(MissionPath):
    pass