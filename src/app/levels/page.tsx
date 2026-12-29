import { LevelList } from "@/components/Levels";

export default function LevelsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-black">🪜 Levels</h1>
      <LevelList />
    </div>
  );
}
