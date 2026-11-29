from typing import Literal
from pydantic import BaseModel, Field


class ConversationTurn(BaseModel):
    role: Literal["student", "tutor"]
    text: str = Field(min_length=1, max_length=6000)


class ExplainRequest(BaseModel):
    problem_id: str
    transcript: str = Field(min_length=1, max_length=6000)

    history: list[ConversationTurn] = Field(
        default_factory=list,
        max_length=16
    )


class ExplainResponse(BaseModel):
    verdict: Literal["correct", "partial", "incorrect"]
    feedback: str
    follow_up: str | None = None
    unlocked: bool = False
    mode: str


class HealthResponse(BaseModel):
    status: str
    evaluation_mode: str
    problems_available: int
