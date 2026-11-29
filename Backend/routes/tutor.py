from fastapi import APIRouter, HTTPException

from data.problems import PROBLEMS
from models.schemas import ExplainRequest, ExplainResponse
from services.evaluator import evaluate_logic


router = APIRouter(
    prefix="/api",
    tags=["AI Tutor"]
)


@router.post("/explain", response_model=ExplainResponse)
async def explain(request: ExplainRequest):

    if request.problem_id not in PROBLEMS:
        raise HTTPException(
            status_code=404,
            detail="Problem not found"
        )

    transcript = request.transcript.strip()

    if not transcript:
        raise HTTPException(
            status_code=400,
            detail="Please explain your approach."
        )

    history = [
        turn.model_dump()
        for turn in request.history
    ]

    return await evaluate_logic(
        request.problem_id,
        transcript,
        history
    )


@router.get("/problems")
async def get_problems():
    return [
        {
            "id": problem_id,
            "title": problem["title"],
            "task": problem["task"]
        }
        for problem_id, problem in PROBLEMS.items()
    ]
