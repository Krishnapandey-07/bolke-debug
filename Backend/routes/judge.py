import os
import httpx

from threading import BoundedSemaphore
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from data.testcases import SIGNATURES
from services.executor import execute_submission


router = APIRouter(
    prefix="/api",
    tags=["Code Judge"]
)

execution_slots = BoundedSemaphore(1)


class JudgeRequest(BaseModel):

    problem_id: str

    language: Literal[
        "python",
        "javascript",
        "java"
    ]

    code: str = Field(
        min_length=1,
        max_length=20000
    )

    action: Literal[
        "run",
        "submit"
    ]


def execute_remote(request, socket_path):

    try:

        transport = httpx.HTTPTransport(
            uds=socket_path
        )

        with httpx.Client(
            transport=transport,
            timeout=40
        ) as client:

            response = client.post(
                "http://localhost/api/judge",
                json=request.model_dump()
            )

            response.raise_for_status()

            return response.json()

    except (httpx.HTTPError, ValueError):

        return {
            "status": "Execution Unavailable",
            "message": (
                "The code execution service is temporarily "
                "unavailable. Please retry."
            )
        }


@router.post("/judge")
def judge(request: JudgeRequest):

    if request.problem_id not in SIGNATURES:

        raise HTTPException(
            status_code=404,
            detail="Problem not found"
        )

    socket_path = os.getenv(
        "JUDGE_SOCKET",
        ""
    ).strip()

    if socket_path:
        return execute_remote(
            request,
            socket_path
        )

    if os.getenv("ENABLE_LOCAL_JUDGE") != "1":

        return {
            "status": "Execution Unavailable",
            "message": "Local code judge is disabled."
        }

    if not execution_slots.acquire(blocking=False):

        return {
            "status": "Execution Unavailable",
            "message": "The judge is busy. Try again."
        }

    try:

        return execute_submission(
            problem_id=request.problem_id,
            language=request.language,
            code=request.code,
            action=request.action
        )

    finally:

        execution_slots.release()
