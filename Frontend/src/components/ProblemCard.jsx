import {
  Lock,
  Unlock,
  CheckCircle2
} from "lucide-react";

export default function ProblemCard({
  problem,
  index,
  active,
  unlocked,
  solved,
  onClick
}) {

  const Icon = solved
    ? CheckCircle2
    : unlocked
      ? Unlock
      : Lock;

  const status = solved
    ? "Solved"
    : unlocked
      ? "Unlocked"
      : "Locked";

  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      aria-label={`${problem.title}, ${status}`}
      className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
        active
          ? "bg-violet-500/10 border-violet-500/40"
          : "border-transparent hover:bg-zinc-800/60"
      }`}
    >

      <span className="text-xs text-zinc-500 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="flex-1 min-w-0">

        <p className="text-sm font-medium truncate">
          {problem.title}
        </p>

        <div className="flex items-center gap-2 mt-1">

          <span className={`text-xs ${
            problem.difficulty === "Easy"
              ? "text-emerald-400"
              : "text-amber-400"
          }`}>
            {problem.difficulty}
          </span>

          {solved && (
            <span className="text-[10px] text-emerald-400">
              · Solved
            </span>
          )}

        </div>

      </div>

      <Icon
        size={16}
        className={
          solved
            ? "text-emerald-400"
            : unlocked
              ? "text-violet-400"
              : "text-zinc-500"
        }
      />

    </button>
  );
}
