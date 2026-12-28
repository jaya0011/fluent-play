"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { duckMusic } from "@/lib/music";

type Recognition = {
  lang: string;
  interimResults: boolean;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onend: () => void;
  onerror: (e: { error: string }) => void;
  start: () => void;
  stop: () => void;
};

function recognitionClass() {
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

const noChange = () => () => {};

/** Puts what the player says into the text box, so they can check it before sending. */
export function MicButton({ onText }: { onText: (text: string) => void }) {
  const supported = useSyncExternalStore(noChange, () => Boolean(recognitionClass()), () => false);
  const [listening, setListening] = useState(false);
  const [problem, setProblem] = useState("");
  const current = useRef<Recognition>(null);

  if (!supported) return null;

  function toggle() {
    if (listening) {
      current.current?.stop();
      return;
    }
    const Speech = recognitionClass();
    if (!Speech) return;
    window.speechSynthesis?.cancel();
    const r = new Speech();
    r.lang = "en-IN";
    r.interimResults = true;
    r.onresult = (e) => onText(Array.from(e.results, (result) => result[0].transcript).join(""));
    r.onend = () => {
      duckMusic("mic", false);
      setListening(false);
    };
    r.onerror = (e) => setProblem(e.error === "not-allowed" ? "Microphone is blocked" : "Could not hear you");
    current.current = r;
    setProblem("");
    setListening(true);
    duckMusic("mic", true);
    r.start();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={listening}
      aria-label={listening ? "Stop listening" : "Speak your reply"}
      title={problem || "Speak your reply. Your browser may send the audio to its speech service."}
      className={`grid size-12 shrink-0 place-items-center rounded-full text-xl ${listening ? "animate-pulse bg-red-500" : problem ? "bg-orange-200" : "bg-violet-100"}`}
    >
      {listening ? "⏹" : "🎤"}
    </button>
  );
}
