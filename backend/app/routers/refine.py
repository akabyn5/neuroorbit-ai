from fastapi import APIRouter

from ..schemas.refinement import (
    RefinementRequest,
    RefinementResponse,
)

router = APIRouter(
    prefix="/api",
    tags=["Refinement"],
)


@router.post("/refine", response_model=RefinementResponse)
def refine_mission_path(request: RefinementRequest):
    return RefinementResponse(
        objective=request.current_path.objective,
        simplified_requirements=request.current_path.simplified_requirements,
        first_action="Read only the first sentence of the lesson.",
        steps=[
            "Read the first sentence.",
            "Identify one important idea.",
            "Write that idea in your own words.",
        ],
        checklist=[
            "One important idea was identified.",
            "The idea was written in your own words.",
        ],
    )