import { LockKeyhole, Code2 } from "lucide-react";

export default function LockedEditor() {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-zinc-800">
        <Code2 size={17} className="text-zinc-500" />
        <span className="text-sm text-zinc-400">Code Editor</span>
        <span className="ml-auto text-xs text-zinc-500">Locked</span>
      </div>

      <div className="min-h-[320px] flex flex-col items-center justify-center text-center p-6 locked-grid">
        <div className="bg-violet-500/10 border border-violet-500/20 text-violet-400 p-5 rounded-2xl mb-5">
          <LockKeyhole size={30} />
        </div>
        <h2 className="text-lg font-semibold">Think before you code.</h2>
        <p className="text-sm text-zinc-500 mt-2">
          Explain your logic to unlock the editor.
        </p>
      </div>
    </section>
  );
}
