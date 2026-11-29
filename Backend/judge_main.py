import os

from pathlib import Path

import uvicorn

from fastapi import FastAPI

from services import executor
from services.packaged_runner import run_isolated


os.environ["BOLKE_ISOLATED_RUNNER"] = "1"
os.environ["ENABLE_LOCAL_JUDGE"] = "1"

executor.run_container = run_isolated

from routes.judge import router


app = FastAPI(
    title="Bolke Debug Isolated Judge",
    docs_url=None,
    redoc_url=None,
    openapi_url=None
)

app.include_router(router)


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "languages": [
            "java",
            "python",
            "javascript"
        ]
    }


if __name__ == "__main__":

    socket_directory = Path("/judge-ipc")

    socket_directory.mkdir(
        parents=True,
        exist_ok=True
    )

    os.chown(socket_directory, 0, 1000)
    socket_directory.chmod(0o750)

    socket_path = socket_directory / "judge.sock"

    socket_path.unlink(missing_ok=True)

    uvicorn.run(
        app,
        uds=str(socket_path),
        log_level="info"
    )
