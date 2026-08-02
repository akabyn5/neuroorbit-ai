from fastapi import FastAPI

from .routers.health import router as health_router


app = FastAPI(
    title="NeuroOrbit AI",
    description="Accessibility-first AI learning workspace for neurodivergent students.",
    version="0.1.0",
)


# Register application routers
app.include_router(health_router)


@app.get("/")
def root():
    return {
        "message": "NeuroOrbit AI Backend Running",
        "version": "0.1.0",
    }