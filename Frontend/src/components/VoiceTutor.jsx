import useLocalStorage from "../hooks/useLocalStorage";
import { useRef, useState } from "react";

import {
  Sparkles,
  Volume2,
  VolumeX,
  ArrowUp,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  RotateCcw
} from "lucide-react";

import VoiceOrb from "./VoiceOrb";
import TutorConversation from "./TutorConversation";
import useVoice from "../hooks/useVoice";
import { evaluateLogic } from "../services/api";


export default function VoiceTutor({
  problem,
  approved,
  onApprove
}) {
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useLocalStorage(
    `bolke_conversation_${problem.id}`,
    []
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const input = useRef(null);

  const {
    enabled,
    speaking,
    speak,
    toggleVoice
  } = useVoice();


  async function sendMessage(text) {

    const content = text.trim();

    if (!content || busy || approved) return;

    const history = messages
      .filter(message =>
        message.role === "student" ||
        message.role === "tutor"
      )
      .map(message => ({
        role: message.role,
        text: message.text
      }))
      .slice(-12);

    setMessages(previous => [
      ...previous,
      {
        role: "student",
        text: content
      }
    ]);

    setTranscript("");
    setError("");
    setBusy(true);

    try {

      const result = await evaluateLogic(
        problem.id,
        content,
        history
      );

      let feedback = result.feedback;

      if (
        result.follow_up &&
        !feedback.includes(result.follow_up)
      ) {
        feedback += "\n\n" + result.follow_up;
      }

      setMessages(previous => [
        ...previous,
        {
          role: "tutor",
          text: feedback,
          verdict: result.verdict,
          mode: result.mode
        }
      ]);

      speak(feedback);

      if (result.verdict === "correct") {
        onApprove();
      }

    } catch (error) {

      setError(error.message);
      setTranscript(content);

    } finally {

      setBusy(false);

    }
  }


  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(transcript);
  }


  function resetConversation() {

    if (busy) return;

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    setMessages([]);
    setTranscript("");
    setError("");

  }


  return (
    <aside className="bg-[#101014] border-l border-zinc-800 p-5">

      <div className="flex items-center justify-between">

        <h2 className="flex items-center gap-2 text-sm font-semibold">

          <Sparkles
            size={18}
            className="text-violet-400"
          />

          AI Tutor

        </h2>

        <div className="flex items-center gap-3">

          <button
            onClick={resetConversation}
            disabled={busy}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="text-zinc-500 hover:text-white"
          >
            <RotateCcw size={16} />
          </button>

          <button
            onClick={toggleVoice}
            aria-label={enabled ? "Mute tutor" : "Unmute tutor"}
            className="text-zinc-400 hover:text-white"
          >
            {enabled
              ? <Volume2 size={19} />
              : <VolumeX size={19} />
            }
          </button>

        </div>

      </div>

      <div className="text-center my-6">

        <VoiceOrb
          busy={busy}
          onClick={() => input.current?.focus()}
        />

        <h3 className="font-semibold mt-3">

          {approved
            ? "Logic approved!"
            : busy
              ? "Thinking..."
              : speaking
                ? "Tutor is speaking"
                : "Explain your approach"
          }

        </h3>

        <p className="text-xs text-zinc-400 mt-2">
          English · Hindi · Hinglish
        </p>

      </div>


      {messages.length > 0 && (

        <div className="mb-5">

          <TutorConversation
            messages={messages}
            busy={busy}
            onSpeak={speak}
          />

        </div>

      )}


      {!approved && (

        <>

          <form
            onSubmit={handleSubmit}
            className="bg-[#09090b] rounded-xl border border-zinc-700 p-3 focus-within:border-violet-500"
          >

            <textarea
              ref={input}
              value={transcript}
              aria-label="Your spoken explanation"
              disabled={busy}
              onChange={event =>
                setTranscript(event.target.value)
              }
              onKeyDown={event => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault();
                  sendMessage(transcript);
                }
              }}
              placeholder={
                messages.length
                  ? "Continue your explanation..."
                  : "Speak using Wispr Flow..."
              }
              rows={3}
              className="w-full bg-transparent resize-y outline-none text-sm placeholder:text-zinc-500"
            />

            <div className="flex items-center justify-between mt-2">

              <span className="text-[10px] text-zinc-500">
                Enter to send
              </span>

              <button
                disabled={busy || !transcript.trim()}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 rounded-lg px-3 py-2 text-xs font-medium flex items-center gap-2"
              >
                Send
                <ArrowUp size={15} />
              </button>

            </div>

          </form>


          <div className="flex flex-wrap gap-2 mt-4">

            <button
              disabled={busy}
              onClick={() => sendMessage(
                "Please give me a small hint."
              )}
              className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-300 hover:bg-amber-500/10 disabled:opacity-40"
            >
              <Lightbulb size={14} />
              Hint
            </button>

            <button
              disabled={busy}
              onClick={() => sendMessage(
                "Explain this question in simple words."
              )}
              className="flex items-center gap-2 rounded-lg border border-violet-500/20 bg-violet-500/5 px-3 py-2 text-xs text-violet-300 hover:bg-violet-500/10 disabled:opacity-40"
            >
              <BookOpen size={14} />
              Explain
            </button>

          </div>

        </>

      )}


      {error && (

        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-300"
        >
          {error}
        </div>

      )}


      {approved && (

        <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">

          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">

            <CheckCircle2 size={19} />

            Editor unlocked

          </div>

          <p className="text-xs text-zinc-400 mt-2">
            Your logic is approved. Start coding.
          </p>

        </div>

      )}


      <p className="text-[10px] text-zinc-500 mt-6 text-center">
        Powered by voice-first learning
      </p>

    </aside>
  );
}
