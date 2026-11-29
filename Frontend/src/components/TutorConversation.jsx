import { useEffect, useRef } from "react";

import {
  Sparkles,
  UserRound,
  CheckCircle2,
  AlertCircle,
  Volume2
} from "lucide-react";


export default function TutorConversation({
  messages,
  busy,
  onSpeak
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }, [messages, busy]);

  return (
    <div
      aria-live="polite"
      className="space-y-4 max-h-[340px] overflow-y-auto pr-1"
    >
      {messages.map((message, index) => {
        const student = message.role === "student";

        return (
          <div
            key={index}
            className={`flex items-start gap-2.5 ${
              student ? "flex-row-reverse" : ""
            }`}
          >
            <div
              className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
                student
                  ? "bg-zinc-800 text-zinc-300"
                  : "bg-violet-500/15 text-violet-400"
              }`}
            >
              {student
                ? <UserRound size={16} />
                : <Sparkles size={16} />
              }
            </div>

            <div
              className={`min-w-0 max-w-[88%] rounded-xl px-3 py-3 text-sm leading-relaxed ${
                student
                  ? "bg-violet-600/15 border border-violet-500/15"
                  : "bg-zinc-900 border border-zinc-800"
              }`}
            >
              {!student && (
                <div className="flex items-center justify-between gap-2 mb-2">

                  <span className={`text-[11px] font-medium ${
                    message.verdict === "correct"
                      ? "text-emerald-400"
                      : message.verdict === "incorrect"
                        ? "text-red-400"
                        : "text-violet-300"
                  }`}>
                    {message.verdict === "correct"
                      ? <span className="flex items-center gap-1">
                          <CheckCircle2 size={13} />
                          Correct
                        </span>
                      : message.verdict === "incorrect"
                        ? <span className="flex items-center gap-1">
                            <AlertCircle size={13} />
                            Incorrect
                          </span>
                        : "AI Tutor"
                    }
                  </span>

                  <button
                    onClick={() => onSpeak(message.text)}
                    aria-label="Replay tutor feedback"
                    className="text-zinc-500 hover:text-white"
                  >
                    <Volume2 size={14} />
                  </button>

                </div>
              )}

              <p className="whitespace-pre-wrap break-words text-zinc-200">
                {message.text}
              </p>

              {message.mode === "offline" && (
                <p className="mt-2 text-[10px] text-amber-400">
                  Limited offline evaluation
                </p>
              )}

            </div>
          </div>
        );
      })}

      {busy && (
        <div className="flex items-center gap-3 text-violet-300 text-xs">

          <div className="flex gap-1">
            {[0, 1, 2].map(index => (
              <span
                key={index}
                className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce"
                style={{
                  animationDelay: `${index * 120}ms`
                }}
              />
            ))}
          </div>

          Tutor is thinking...

        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
