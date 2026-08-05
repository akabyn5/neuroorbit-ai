from fastapi import APIRouter

from ..schemas.adaptation import (
    AdaptationRequest,
    AdaptationResponse,
)

router = APIRouter(
    prefix="/api",
    tags=["Adaptation"],
)


@router.post("/adapt", response_model=AdaptationResponse)
def adapt_lesson(request: AdaptationRequest):
    return AdaptationResponse(
        objective="Understand the main concept of the lesson.",
        simplified_requirements=[
            "Read the lesson text.",
            "Identify the main idea.",
            "Write a short explanation.",
        ],
        first_action="Read the first paragraph of the lesson.",
        steps=[
            "Read the first paragraph.",
            "Identify the main idea.",
            "Write one sentence explaining the main idea.",
        ],
        checklist=[
            "The main idea is identified.",
            "A short explanation is written.",
        ],
    )