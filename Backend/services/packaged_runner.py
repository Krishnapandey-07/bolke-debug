import os
import signal
import subprocess
import tempfile
import time

from pathlib import Path


MAX_OUTPUT_BYTES = 65536
STUDENT_UID = 65534
STUDENT_GID = 65534


def cleanup_student_processes():
    for entry in Path("/proc").iterdir():
        if not entry.name.isdigit():
            continue

        try:
            status = (entry / "status").read_text()

            for line in status.splitlines():
                if line.startswith("Uid:"):
                    uid = int(line.split()[1])

                    if uid == STUDENT_UID:
                        os.kill(int(entry.name), signal.SIGKILL)

                    break

        except (OSError, ValueError, ProcessLookupError):
            continue


def run_isolated(language, directory):
    root = Path(directory)

    workspace = root / "work"
    workspace.mkdir()
    workspace.chmod(0o700)
    os.chown(workspace, STUDENT_UID, STUDENT_GID)

    commands = {
        "python": [
            "/usr/local/bin/python",
            "-I",
            str(root / "main.py")
        ],

        "javascript": [
            "/usr/bin/node",
            "--max-old-space-size=128",
            str(root / "main.js")
        ],

        "java": [
            "/bin/sh",
            "-c",
            'javac -J-XX:ActiveProcessorCount=1 '
            '-J-Xmx128m -d "$1" "$2" "$3" || exit 20; '
            'exec java -XX:ActiveProcessorCount=1 '
            '-Xmx128m -cp "$1" Main',
            "bolke-java",
            str(workspace),
            str(root / "Solution.java"),
            str(root / "Main.java")
        ]
    }

    command = [
        "/bin/sh",
        "-c",
        'ulimit -c 0; ulimit -f 128; exec "$@"',
        "bolke-runner",
        *commands[language]
    ]

    timeout = 25 if language == "java" else 10

    started = time.monotonic()

    failure = None
    process = None

    with tempfile.TemporaryFile() as output:

        try:
            process = subprocess.Popen(
                command,
                cwd=str(workspace),

                stdout=output,
                stderr=subprocess.STDOUT,
                stdin=subprocess.DEVNULL,

                user=STUDENT_UID,
                group=STUDENT_GID,
                extra_groups=[],

                start_new_session=True,

                env={
                    "PATH": "/usr/local/bin:/usr/bin:/bin",
                    "HOME": str(workspace),
                    "TMPDIR": str(workspace),
                    "LANG": "C.UTF-8"
                }
            )

            while process.poll() is None:

                if time.monotonic() - started > timeout:
                    failure = "Time Limit Exceeded"
                    break

                if os.fstat(output.fileno()).st_size > MAX_OUTPUT_BYTES:
                    failure = "Output Limit Exceeded"
                    break

                time.sleep(0.03)

            if failure:
                cleanup_student_processes()

            process.wait(timeout=5)

            if os.fstat(output.fileno()).st_size > MAX_OUTPUT_BYTES:
                failure = "Output Limit Exceeded"

            output.seek(0)

            text = output.read(MAX_OUTPUT_BYTES).decode(
                "utf-8",
                errors="replace"
            )

            return {
                "failure": failure,
                "returncode": process.returncode,
                "output": text,
                "runtime_ms": round(
                    (time.monotonic() - started) * 1000
                )
            }

        finally:

            cleanup_student_processes()

            if process is not None and process.poll() is None:
                process.kill()
                process.wait()
