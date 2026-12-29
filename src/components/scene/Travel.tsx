"use client";

import { useEffect, useRef } from "react";
import { Scene } from "./Scene";

const captions: Record<string, string> = {
  "cab-01": "Your cab is here. Off we go!",
  "cafe-01": "You walk into the café...",
};

/** Short moving scene between two missions. */
export function Travel({ to, onArrive }: { to: string; onArrive: () => void }) {
  const arrive = useRef(onArrive);
  useEffect(() => {
    arrive.current = onArrive;
  });
  useEffect(() => {
    const timer = setTimeout(() => arrive.current(), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-stone-900 p-4 text-white">
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl">
        <Scene name="cab" goalsMet={[]} done={false} />
      </div>
      <p className="text-xl font-semibold">{captions[to] ?? "On the way..."}</p>
      <button type="button" onClick={onArrive} className="underline">
        Skip
      </button>
    </div>
  );
}
