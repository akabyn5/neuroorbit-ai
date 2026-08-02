from fastapi import FastAPI

app = FastAPI(
    title="NeuroOrbit AI",
    description="Accessibility-first AI learning workspace for neurodivergent students.",
    version="0.1.0",
)


@app.get("/")
def root():
    return {
        "message": "NeuroOrbit AI Backend Running",
        "version": "0.1.0",
    }