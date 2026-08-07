from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers.adapt import router as adapt_router
from .routers.health import router as health_router

app = FastAPI(
    title="NeuroOrbit AI",
    description="Accessibility-first AI learning workspace for neurodivergent students.",
    version="0.1.0",
)

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register application routers
app.include_router(health_router)
app.include_router(adapt_router)


@app.get("/")
def root():
    return {
        "message": "NeuroOrbit AI Backend Running",
        "version": "0.1.0",
    }