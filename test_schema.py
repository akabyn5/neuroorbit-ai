from backend.app.schemas.adaptation import (
    AdaptationRequest,
    LearningPreferences,
)

example = AdaptationRequest(
    assignment="Explain Newton's Laws.",
    preferences=LearningPreferences(
        fewer_words=True,
        smaller_steps=True,
        visual_explanation=False,
        more_examples=True,
        preserve_full_detail=False,
    ),
)

print(example.model_dump())