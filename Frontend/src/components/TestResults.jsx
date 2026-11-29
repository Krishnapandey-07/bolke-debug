import {
  CheckCircle2,
  XCircle,
  Clock3,
  AlertCircle,
  Terminal
} from "lucide-react";

export default function TestResults({ result, busy }) {

  if (busy) {
    return (
      <div className="p-8 text-center text-zinc-400 text-sm animate-pulse">
        Evaluating your solution...
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-zinc-500">
        <Terminal size={26} className="mb-3" />
        <p className="text-sm">Run your code to see results.</p>
      </div>
    );
  }

  const accepted = result.status === "Accepted";

  const verdictColors = {
    "Accepted": "text-emerald-400",
    "Wrong Answer": "text-red-400",
    "Runtime Error": "text-red-400",
    "Compilation Error": "text-orange-400",
    "Time Limit Exceeded": "text-amber-400"
  };

  return (
    <div className="p-5 space-y-4">
      <div className={`flex items-center gap-2 text-lg font-semibold ${
        verdictColors[result.status] || "text-zinc-300"
      }`}>
        {accepted
          ? <CheckCircle2 size={22} />
          : <XCircle size={22} />
        }
        {result.status}
      </div>

      {typeof result.total === "number" && (
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-zinc-400">Test cases passed</span>
            <span>{result.passed}/{result.total}</span>
          </div>

          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                accepted ? "bg-emerald-500" : "bg-violet-500"
              }`}
              style={{
                width: `${result.total ? result.passed / result.total * 100 : 0}%`
              }}
            />
          </div>
        </div>
      )}

      {typeof result.runtime_ms === "number" && (
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <Clock3 size={15} />
          Runtime: {result.runtime_ms} ms
        </div>
      )}

      {result.message && (
        <div className="flex items-start gap-2 text-sm text-zinc-300 bg-zinc-900 rounded-lg p-3">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <p>{result.message}</p>
        </div>
      )}

      {result.cases?.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-3 rounded-lg border border-zinc-800"
        >
          <span className="text-sm">Case {index + 1}</span>

          <span className={`text-xs ${
            item.passed ? "text-emerald-400" : "text-red-400"
          }`}>
            {item.passed ? "Passed" : "Failed"}
          </span>
        </div>
      ))}
    </div>
  );
}
