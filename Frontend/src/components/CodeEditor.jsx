import useLocalStorage from "../hooks/useLocalStorage";
import { useState } from "react";

import Editor, { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";

import EditorWorker from "monaco-editor/esm/vs/editor/editor.worker.js?worker";
import JsWorker from "monaco-editor/esm/vs/language/typescript/ts.worker.js?worker";

import {
  Code2,
  Unlock,
  RotateCcw,
  Play,
  Send,
  LoaderCircle
} from "lucide-react";

import { getAllStarters } from "../data/starters";
import testcases from "../data/testcases";
import { executeCode } from "../services/api";

import TestCasePanel from "./TestCasePanel";
import TestResults from "./TestResults";

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === "javascript" || label === "typescript") {
      return new JsWorker();
    }

    return new EditorWorker();
  }
};

loader.config({ monaco });

export default function CodeEditor({ problem, onSolved }) {
  const [language, setLanguage] = useLocalStorage(
    `bolke_language_${problem.id}`,
    "java"
  );

  const [drafts, setDrafts] = useLocalStorage(
    `bolke_drafts_${problem.id}`,
    () => getAllStarters(problem.id)
  );

  const [activeTab, setActiveTab] = useState("cases");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  function updateCode(value) {
    setDrafts(previous => ({
      ...previous,
      [language]: value ?? ""
    }));
  }

  function resetCode() {
    if (!window.confirm("Reset your current solution?")) return;

    const starters = getAllStarters(problem.id);

    setDrafts(previous => ({
      ...previous,
      [language]: starters[language]
    }));

    setResult(null);
  }

  async function handleExecution(action) {
    if (busy) return;

    setBusy(true);
    setResult(null);
    setActiveTab("results");

    try {
      const response = await executeCode({
        problemId: problem.id,
        language,
        code: drafts[language],
        action
      });

      setResult(response);

      if (
        action === "submit" &&
        response.status === "Accepted"
      ) {
        onSolved?.(problem.id);
      }

    } catch (error) {
      setResult({
        status: "Execution Unavailable",
        message: error.message
      });

    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-emerald-500/25 overflow-hidden bg-[#111115]">

      <div className="flex flex-wrap items-center gap-3 px-4 py-4 border-b border-zinc-800">

        <Code2 size={18} className="text-violet-400" />

        <span className="text-sm font-medium">
          Code Editor
        </span>

        <span className="text-xs flex items-center gap-1 text-emerald-400">
          <Unlock size={13} />
          Unlocked
        </span>

        <select
          value={language}
          disabled={busy}
          aria-label="Programming language"
          onChange={event => {
            setLanguage(event.target.value);
            setResult(null);
          }}
          className="ml-auto rounded-lg bg-zinc-900 border border-zinc-700 px-3 py-2 text-xs"
        >
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
        </select>

        <button
          onClick={resetCode}
          disabled={busy}
          aria-label="Reset code"
          title="Reset code"
          className="p-2 rounded-lg text-zinc-400 hover:bg-zinc-800"
        >
          <RotateCcw size={16} />
        </button>

      </div>

      <Editor
        height="360px"
        language={language}
        theme="vs-dark"
        value={drafts[language]}
        onChange={updateCode}
        path={`${problem.id}-${language}`}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: "on",
          padding: { top: 16 },
          fontFamily: "Menlo, monospace",
          tabSize: 4,
          readOnly: busy,
          ariaLabel: `Code editor for ${problem.title}`
        }}
      />

      <div className="flex flex-wrap items-center justify-end gap-3 p-4 border-t border-zinc-800">

        <button
          onClick={() => handleExecution("run")}
          disabled={busy}
          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 transition"
        >
          {busy
            ? <LoaderCircle size={16} className="animate-spin" />
            : <Play size={16} />
          }

          Run Code
        </button>

        <button
          onClick={() => handleExecution("submit")}
          disabled={busy}
          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 transition"
        >
          <Send size={16} />
          Submit
        </button>

      </div>

      <div className="border-t border-zinc-800">

        <div className="flex gap-5 px-5 border-b border-zinc-800">

          {[
            ["cases", "Test Cases"],
            ["results", "Test Results"]
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`py-3 text-sm border-b-2 transition ${
                activeTab === id
                  ? "border-violet-500 text-violet-300"
                  : "border-transparent text-zinc-500 hover:text-zinc-200"
              }`}
            >
              {label}
            </button>
          ))}

        </div>

        {activeTab === "cases"
          ? <TestCasePanel cases={testcases[problem.id]} />
          : <TestResults result={result} busy={busy} />
        }

      </div>

    </section>
  );
}
