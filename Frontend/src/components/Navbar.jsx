import {
  Terminal,
  AudioLines,
  RotateCcw
} from "lucide-react";

import ProgressBar from "./ProgressBar";

export default function Navbar({
  count,
  solvedCount,
  total,
  onReset
}) {

  return (
    <header className="h-[68px] border-b border-zinc-800 flex items-center justify-between px-4 sm:px-6 gap-3">

      <div className="flex items-center gap-3">

        <div className="bg-violet-600 p-2.5 rounded-xl">
          <Terminal size={22} />
        </div>

        <div>

          <h1 className="font-bold text-xl tracking-tight">

            Bolke<span className="text-violet-400">Debug</span>

          </h1>

          <p className="hidden sm:block text-[10px] text-zinc-500 tracking-widest uppercase">
            Think. Speak. Code.
          </p>

        </div>

      </div>

      <div className="flex items-center gap-4 sm:gap-6">

        <span className="hidden lg:flex items-center gap-2 text-xs text-violet-300">

          <AudioLines size={16} />

          Voice-first learning

        </span>

        <ProgressBar
          count={count}
          solvedCount={solvedCount}
          total={total}
        />

        <button
          onClick={onReset}
          title="Reset all progress"
          aria-label="Reset all progress"
          className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-red-400 hover:border-red-500/30 transition"
        >

          <RotateCcw size={16} />

        </button>

      </div>

    </header>
  );
}
