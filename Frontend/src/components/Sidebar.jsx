import { Layers3 } from "lucide-react";

import ProblemCard from "./ProblemCard";

export default function Sidebar({
  problems,
  selected,
  unlocked,
  solved,
  onSelect
}) {

  return (
    <aside className="bg-[#101014] border-r border-zinc-800 p-4">

      <div className="flex items-center justify-between mb-6 px-2">

        <h2 className="flex items-center gap-2 text-sm font-semibold">

          <Layers3
            size={17}
            className="text-violet-400"
          />

          Problems

        </h2>

        <span className="text-xs text-zinc-500">
          {problems.length}
        </span>

      </div>

      <p className="text-[10px] uppercase tracking-widest text-zinc-500 px-2 mb-3">
        Arrays
      </p>

      <div className="space-y-1">

        {problems.map((problem, index) => (

          <ProblemCard
            key={problem.id}
            problem={problem}
            index={index}
            active={selected === problem.id}
            unlocked={Boolean(unlocked[problem.id])}
            solved={Boolean(solved[problem.id])}
            onClick={() => onSelect(problem.id)}
          />

        ))}

      </div>

      <div className="mt-8 pt-5 border-t border-zinc-800 px-2">

        <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
          Status
        </p>

        <div className="space-y-2 text-xs text-zinc-400">

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-zinc-500"/>
            Locked
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-400"/>
            Unlocked
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"/>
            Solved
          </div>

        </div>

      </div>

    </aside>
  );
}
