import { Braces } from "lucide-react";

export default function ProblemPanel({ problem }) {
  return (
    <article className="mb-7">
      <div className="flex items-center gap-2 text-xs text-zinc-500 mb-5">
        <Braces size={15} />
        Practice / Arrays
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <h1 className="text-3xl font-semibold tracking-tight">
          {problem.title}
        </h1>
        <span className={`rounded-full px-3 py-1 text-xs ${
          problem.difficulty === "Easy"
            ? "bg-emerald-500/10 text-emerald-400"
            : "bg-amber-500/10 text-amber-400"
        }`}>
          {problem.difficulty}
        </span>
      </div>

      <p className="text-zinc-300 mt-4 text-sm">{problem.task}</p>

      <div className="grid sm:grid-cols-2 gap-4 mt-7">
        {[
          ["Input", problem.input],
          ["Output", problem.output]
        ].map(([label, value]) => (
          <div key={label}
            className="bg-[#111115] border border-zinc-800 rounded-xl p-5">
            <p className="text-xs text-zinc-500 mb-3">{label}</p>
            <pre className="font-mono text-sm text-violet-200 whitespace-pre-wrap">
              {value}
            </pre>
          </div>
        ))}
      </div>

      <h3 className="text-xs text-zinc-400 mt-6 mb-3">Constraints</h3>
      <div className="flex flex-wrap gap-2">
        {problem.constraints.map(constraint => (
          <code key={constraint}
            className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-md px-3 py-1.5">
            {constraint}
          </code>
        ))}
      </div>
    </article>
  );
}
