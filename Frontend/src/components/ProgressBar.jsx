export default function ProgressBar({
  count,
  solvedCount = 0,
  total
}) {

  return (
    <div className="w-32 sm:w-40 space-y-2">

      <div>

        <div className="flex justify-between text-[10px] text-zinc-400 mb-1">
          <span>Logic approved</span>
          <span>{count}/{total}</span>
        </div>

        <div className="h-1 rounded-full bg-zinc-800 overflow-hidden">

          <div
            className="h-full bg-violet-500 rounded-full transition-all duration-500"
            style={{
              width: `${total ? count / total * 100 : 0}%`
            }}
          />

        </div>

      </div>

      <div>

        <div className="flex justify-between text-[10px] text-zinc-400 mb-1">
          <span>Problems solved</span>
          <span>{solvedCount}/{total}</span>
        </div>

        <div className="h-1 rounded-full bg-zinc-800 overflow-hidden">

          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{
              width: `${total ? solvedCount / total * 100 : 0}%`
            }}
          />

        </div>

      </div>

    </div>
  );
}
