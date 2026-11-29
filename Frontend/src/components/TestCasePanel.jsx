import { useState } from "react";
import { FlaskConical } from "lucide-react";

export default function TestCasePanel({ cases = [] }) {
  const [selected, setSelected] = useState(0);

  const currentCase = cases[selected];

  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <FlaskConical size={16} className="text-violet-400" />
        <h3 className="text-sm font-medium">Test Cases</h3>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {cases.map((item, index) => (
          <button
            key={index}
            onClick={() => setSelected(index)}
            className={`rounded-lg px-3 py-2 text-xs border transition ${
              selected === index
                ? "bg-violet-500/10 border-violet-500/40 text-violet-300"
                : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
            }`}
          >
            Case {index + 1}
          </button>
        ))}
      </div>

      {currentCase && (
        <div className="space-y-4">
          <div>
            <p className="text-xs text-zinc-400 mb-2">Input</p>
            <pre className="bg-[#09090b] border border-zinc-800 rounded-lg p-3 text-sm font-mono whitespace-pre-wrap">
              {JSON.stringify(currentCase.args)}
            </pre>
          </div>

          <div>
            <p className="text-xs text-zinc-400 mb-2">
              Expected Output
            </p>
            <pre className="bg-[#09090b] border border-zinc-800 rounded-lg p-3 text-sm font-mono whitespace-pre-wrap">
              {JSON.stringify(currentCase.expected)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
