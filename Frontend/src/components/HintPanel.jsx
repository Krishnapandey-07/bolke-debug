import { Lightbulb } from "lucide-react";

export default function HintPanel({ hints, level, onHint }) {
  return (
    <div className="mt-5">
      <button
        onClick={onHint}
        disabled={level >= hints.length}
        className="flex items-center gap-2 text-sm text-amber-300 disabled:opacity-40"
      >
        <Lightbulb size={17} />
        {level === 0 ? "Need a hint?" : "Next hint"}
        <span className="text-xs text-zinc-500">
          {level}/{hints.length}
        </span>
      </button>

      {level > 0 && (
        <div className="mt-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4"
          aria-live="polite">
          <p className="text-sm text-amber-100/80">
            {hints[level - 1]}
          </p>
        </div>
      )}
    </div>
  );
}
