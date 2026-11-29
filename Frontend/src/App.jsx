import { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProblemPanel from "./components/ProblemPanel";
import LockedEditor from "./components/LockedEditor";
import CodeEditor from "./components/CodeEditor";
import VoiceTutor from "./components/VoiceTutor";

import useLocalStorage from "./hooks/useLocalStorage";
import problems from "./data/problems";

export default function App() {

  const [selected, setSelected] = useLocalStorage(
    "bolke_selected",
    problems[0].id
  );

  const [unlocked, setUnlocked] = useLocalStorage(
    "bolke_unlocked",
    {}
  );

  const [solved, setSolved] = useLocalStorage(
    "bolke_solved",
    {}
  );

  const [resetVersion, setResetVersion] = useState(0);

  const problem =
    problems.find(item => item.id === selected)
    || problems[0];

  const approved = Boolean(unlocked[problem.id]);

  const unlockedCount = problems.filter(
    item => unlocked[item.id]
  ).length;

  const solvedCount = problems.filter(
    item => solved[item.id]
  ).length;


  function approveLogic() {
    setUnlocked(previous => ({
      ...previous,
      [problem.id]: true
    }));
  }


  function markSolved(problemId) {
    setSolved(previous => ({
      ...previous,
      [problemId]: true
    }));
  }


  function resetProgress() {
    const confirmed = window.confirm(
      "Reset all progress, code drafts and tutor conversations? This cannot be undone."
    );

    if (!confirmed) return;

    Object.keys(localStorage)
      .filter(key => key.startsWith("bolke_"))
      .forEach(key => localStorage.removeItem(key));

    setSelected(problems[0].id);
    setUnlocked({});
    setSolved({});
    setResetVersion(previous => previous + 1);
  }


  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">

      <Navbar
        count={unlockedCount}
        solvedCount={solvedCount}
        total={problems.length}
        onReset={resetProgress}
      />

      <main className="workspace">

        <Sidebar
          problems={problems}
          selected={problem.id}
          unlocked={unlocked}
          solved={solved}
          onSelect={setSelected}
        />

        <section className="min-w-0 p-6 lg:p-8">

          <ProblemPanel problem={problem} />

          {approved ? (
            <CodeEditor
              key={`${problem.id}-${resetVersion}`}
              problem={problem}
              onSolved={markSolved}
            />
          ) : (
            <LockedEditor />
          )}

        </section>

        <VoiceTutor
          key={`${problem.id}-${resetVersion}`}
          problem={problem}
          approved={approved}
          onApprove={approveLogic}
        />

      </main>

    </div>
  );
}
