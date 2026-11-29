export async function evaluateLogic(problemId, transcript, history = []) {
  const response = await fetch("/api/explain", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      problem_id: problemId,
      transcript,
      history: history.slice(-12)
    })
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));

    throw new Error(
      typeof error.detail === "string"
        ? error.detail
        : "AI tutor is temporarily unavailable. Please retry."
    );
  }

  const data = await response.json();

  if (
    !["correct", "partial", "incorrect"].includes(data.verdict) ||
    typeof data.feedback !== "string"
  ) {
    throw new Error("Unexpected response from the AI tutor.");
  }

  return data;
}


export async function executeCode({
  problemId,
  language,
  code,
  action
}) {
  const response = await fetch("/api/judge", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      problem_id: problemId,
      language,
      code,
      action
    })
  });

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "Code execution engine is not connected yet."
        : "Code execution failed. Please try again."
    );
  }

  return response.json();
}
