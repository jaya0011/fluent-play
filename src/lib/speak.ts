import { duckMusic } from "./music";
import { getSettings, SPEEDS } from "./settings";

let current: SpeechSynthesisUtterance | null = null;

export function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = "en-IN";
  line.rate = SPEEDS.find((s) => s.value === getSettings().speed)?.rate ?? 1;
  // A cancelled line can report back after the next one has started.
  line.onend = line.onerror = () => {
    if (current === line) duckMusic("voice", false);
  };
  current = line;
  duckMusic("voice", true);
  window.speechSynthesis.speak(line);
}
