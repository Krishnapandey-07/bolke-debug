import { useState, useEffect, useRef } from "react";

export default function useVoice() {
  const [enabled, setEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);

  const voices = useRef([]);

  useEffect(() => {
    if (!window.speechSynthesis) return;

    function loadVoices() {
      voices.current = window.speechSynthesis.getVoices();
    }

    loadVoices();

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoices
    );

    return () => {
      window.speechSynthesis.cancel();

      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoices
      );
    };
  }, []);

  function detectLanguage(text) {
    const hindiPattern = /[\u0900-\u097F]/;
    return hindiPattern.test(text) ? "hi-IN" : "en-IN";
  }

  function selectVoice(language) {
    const available = voices.current;

    return (
      available.find(
        voice =>
          voice.lang === language &&
          /natural|premium|enhanced/i.test(voice.name)
      ) ||
      available.find(voice => voice.lang === language) ||
      available.find(
        voice => voice.lang.startsWith(language.split("-")[0])
      ) ||
      null
    );
  }

  function speak(text) {
    if (!enabled || !window.speechSynthesis || !text) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const language = detectLanguage(text);

    utterance.lang = language;
    utterance.rate = 1.08;
    utterance.pitch = 1.0;
    utterance.volume = 1;

    const voice = selectVoice(language);

    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function toggleVoice() {
    if (enabled) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    }

    setEnabled(previous => !previous);
  }

  return {
    enabled,
    speaking,
    speak,
    toggleVoice
  };
}
