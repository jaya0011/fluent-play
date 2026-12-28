"use client";

import { useEffect, useRef } from "react";
import { Cab, Road } from "./parts";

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
    const timer = setTimeout(() => arrive.current(), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-stone-900 p-4 text-white">
      <svg viewBox="0 0 800 450" className="w-full max-w-3xl rounded-2xl" aria-hidden>
        <Road />
        <g className="anim-drive">
          <g transform="translate(0 260)">
            <Cab />
          </g>
        </g>
      </svg>
      <p className="text-xl font-semibold">{captions[to] ?? "On the way..."}</p>
      <button type="button" onClick={onArrive} className="underline">
        Skip
      </button>
    </div>
  );
}
