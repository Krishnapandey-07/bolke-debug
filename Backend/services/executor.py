import logging
import json
import os
import shutil
import subprocess
import tempfile
import time
import uuid

from pathlib import Path

from data.testcases import SIGNATURES, get_testcases


IMAGES = {
    "python": "python:3.12-slim",
    "javascript": "node:22-bookworm-slim",
    "java": "eclipse-temurin:21-jdk-jammy"
}

RESULT_PREFIX = "__BOLKE_RESULT__"

MAX_OUTPUT_BYTES = 65536


def result(status, total=0, passed=0, **extra):
    return {
        "status": status,
        "total": total,
        "passed": passed,
        **extra
    }


def build_python(code, method, args):
    return code + f"""

import json as _judge_json

_judge_inputs = {_python_repr(args)}

for _judge_args in _judge_inputs:
    _judge_answer = getattr(Solution(), {method!r})(*_judge_args)
    print(
        {RESULT_PREFIX!r}
        + _judge_json.dumps(_judge_answer)
    )
"""


def _python_repr(value):
    return repr(value)


def build_javascript(code, method, args):
    return code + f"""

const __judgeInputs = {json.dumps(args)};

for (const __judgeArgs of __judgeInputs) {{
    const __judgeAnswer = {method}(...__judgeArgs);

    console.log(
        "{RESULT_PREFIX}" + JSON.stringify(__judgeAnswer)
    );
}}
"""


def java_literal(value):
    if isinstance(value, list):
        return "new int[]{" + ",".join(
            str(item) for item in value
        ) + "}"

    return str(value)


def build_java(method, return_type, args):
    calls = []

    for case in args:
        arguments = ", ".join(
            java_literal(value) for value in case
        )

        call = f"new Solution().{method}({arguments})"

        if return_type == "int[]":
            call = f"java.util.Arrays.toString({call})"

        calls.append(
            f'System.out.println("{RESULT_PREFIX}" + {call});'
        )

    statements = "\n".join(calls)

    return f"""
public class Main {{
    public static void main(String[] args) {{
        {statements}
    }}
}}
"""


def remove_container(name):
    try:
        subprocess.run(
            ["docker", "rm", "-f", name],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=8
        )
    except (OSError, subprocess.TimeoutExpired):
        pass


def run_container(language, directory):
    name = "bolke-" + uuid.uuid4().hex[:16]

    commands = {
        "python": ["python", "-I", "/submission/main.py"],

        "javascript": [
            "node",
            "--max-old-space-size=128",
            "/submission/main.js"
        ],

        "java": [
            "sh",
            "-c",
            "javac -d /tmp /submission/Solution.java "
            "/submission/Main.java || exit 20; "
            "java -Xmx128m -cp /tmp Main"
        ]
    }

    command = [
        "docker", "run",
        "--rm",
        "--pull=never",
        "--name", name,
        "--network", "none",
        "--memory", "384m",
        "--cpus", "1",
        "--pids-limit", "64",
        "--read-only",
        "--cap-drop", "ALL",
        "--security-opt", "no-new-privileges",
        "--user", "65534:65534",
        "--tmpfs", "/tmp:rw,nosuid,nodev,size=64m",
        "--mount",
        f"type=bind,source={directory},target=/submission,readonly",
        IMAGES[language],
        *commands[language]
    ]

    timeout = 25 if language == "java" else 15

    started = time.monotonic()

    with tempfile.TemporaryFile() as output:
        process = subprocess.Popen(
            command,
            stdout=output,
            stderr=subprocess.STDOUT
        )

        failure = None

        try:
            while process.poll() is None:
                if time.monotonic() - started > timeout:
                    failure = "Time Limit Exceeded"
                    break

                if os.fstat(output.fileno()).st_size > MAX_OUTPUT_BYTES:
                    failure = "Output Limit Exceeded"
                    break

                time.sleep(0.05)

            if failure:
                remove_container(name)
                process.kill()
                process.wait()

            if os.fstat(output.fileno()).st_size > MAX_OUTPUT_BYTES:
                failure = "Output Limit Exceeded"

            output.seek(0)

            text = output.read(MAX_OUTPUT_BYTES).decode(
                "utf-8",
                errors="replace"
            )

            elapsed = round(
                (time.monotonic() - started) * 1000
            )

            return {
                "failure": failure,
                "returncode": process.returncode,
                "output": text,
                "runtime_ms": elapsed
            }

        finally:
            if process.poll() is None:
                process.kill()
                process.wait()

            remove_container(name)


def matches(problem_id, actual, expected):
    if problem_id == "duplicates":
        if not isinstance(actual, list):
            return False

        if any(type(value) is not int for value in actual):
            return False

        return sorted(actual) == expected

    if type(actual) is not type(expected):
        return False

    if isinstance(expected, list):
        if any(type(value) is not int for value in actual):
            return False

    return actual == expected


def execute_submission(problem_id, language, code, action):
    tests = get_testcases(problem_id, action)
    total = len(tests)

    if (
        os.getenv("BOLKE_ISOLATED_RUNNER") != "1"
        and not shutil.which("docker")
    ):
        return result(
            "Execution Unavailable",
            total,
            message="Docker is not installed."
        )

    method, return_type = SIGNATURES[problem_id]
    args = [case["args"] for case in tests]

    try:
        with tempfile.TemporaryDirectory(
            prefix="bolke-"
        ) as directory:

            root = Path(directory)

            root.chmod(0o755)

            if language == "python":
                (root / "main.py").write_text(
                    build_python(code, method, args)
                )

            elif language == "javascript":
                (root / "main.js").write_text(
                    build_javascript(code, method, args)
                )

            elif language == "java":
                (root / "Solution.java").write_text(code)

                (root / "Main.java").write_text(
                    build_java(method, return_type, args)
                )

            for file in root.iterdir():
                file.chmod(0o644)

            execution = run_container(language, directory)

    except OSError as error:
        logging.exception("Judge execution environment failed")

        return result(
            "Execution Unavailable",
            total,
            message="Unable to start the execution environment."
        )

    runtime = execution["runtime_ms"]

    if execution["failure"]:
        return result(
            execution["failure"],
            total,
            runtime_ms=runtime
        )

    if execution["returncode"] != 0:
        status = "Runtime Error"

        if execution["returncode"] == 20:
            status = "Compilation Error"

        elif execution["returncode"] == 125:
            status = "Execution Unavailable"

        elif (
            "SyntaxError" in execution["output"]
            or "IndentationError" in execution["output"]
        ):
            status = "Compilation Error"

        message = execution["output"][-1500:]

        if action == "submit":
            message = (
                "Execution failed. Use Run Code "
                "to inspect errors on visible cases."
            )

        return result(
            status,
            total,
            runtime_ms=runtime,
            message=message
        )

    answers = []

    for line in execution["output"].splitlines():
        if line.startswith(RESULT_PREFIX):
            try:
                answers.append(
                    json.loads(line[len(RESULT_PREFIX):])
                )
            except json.JSONDecodeError:
                answers.append(None)

    if len(answers) != total:
        return result(
            "Runtime Error",
            total,
            runtime_ms=runtime,
            message="Your solution did not return all required outputs."
        )

    cases = []
    passed = 0

    for index, case in enumerate(tests):
        actual = answers[index]
        expected = case["expected"]

        correct = matches(
            problem_id,
            actual,
            expected
        )

        passed += int(correct)

        case_result = {
            "passed": correct
        }

        if index < 3:
            case_result.update({
                "input": case["args"],
                "expected": expected,
                "actual": actual
            })
        else:
            case_result["hidden"] = True

        cases.append(case_result)

    accepted = passed == total

    return result(
        "Accepted" if accepted else "Wrong Answer",
        total,
        passed,
        runtime_ms=runtime,
        cases=cases,
        message=(
            "All test cases passed!"
            if accepted
            else "Your solution failed one or more test cases."
        )
    )
