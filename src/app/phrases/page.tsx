import { PhraseList } from "@/components/PhraseList";
import { missions } from "@/content/missions";

export default function PhrasesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Phrase backpack</h1>
      <PhraseList groups={missions.map(({ id, title, phrases }) => ({ id, title, phrases }))} />
    </div>
  );
}
