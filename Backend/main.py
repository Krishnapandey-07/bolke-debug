from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from data.problems import PROBLEMS
from routes.tutor import router
from services.evaluator import ai_enabled


app = FastAPI(
    title="Bolke Debug API",
    description="Voice-first programming logic evaluation",
    version="2.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)


app.include_router(router)


@app.get("/api")
async def root():
    return {
        "name": "Bolke Debug",
        "status": "running",
        "version": "2.0.0"
    }


@app.get("/api/health")
async def health():
    return {
        "status": "healthy",
        "evaluation_mode": "gemini" if ai_enabled() else "offline",
        "problems_available": len(PROBLEMS)
    }


from routes.judge import router as judge_router

app.include_router(judge_router)


# BOLKE PRODUCTION FRONTEND

from pathlib import Path
from fastapi.staticfiles import StaticFiles


frontend_dist = (
    Path(__file__).resolve().parent.parent
    / "Frontend"
    / "dist"
)

if frontend_dist.is_dir():

    app.mount(
        "/",
        StaticFiles(
            directory=str(frontend_dist),
            html=True
        ),
        name="frontend"
    )
