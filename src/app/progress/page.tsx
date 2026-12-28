import { DailyPanel, ProgressPanel, StreakPanel } from "@/components/Panels";

export default function ProgressPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-black">📊 Progress</h1>
      <div className="grid gap-5 lg:grid-cols-3">
        <ProgressPanel />
        <DailyPanel />
        <StreakPanel />
      </div>
    </div>
  );
}
