from backend.app.schemas.adaptation import (
    AdaptationRequest,
    LearningPreferences,
)


example = AdaptationRequest(
    lesson_text="Write a report explaining the water cycle.",
    preferences=LearningPreferences(
        fewer_words=True,
        smaller_steps=True,
        more_examples=False,
        visual_explanation=False,
    ),
)

print(example.model_dump())