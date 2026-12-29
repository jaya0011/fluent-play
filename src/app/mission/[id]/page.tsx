import Link from "next/link";
import { notFound } from "next/navigation";
import { LevelGate } from "@/components/Levels";
import { Play } from "@/components/Play";
import { getMission, missions } from "@/content/missions";
import { categories } from "@/lib/catalog";
import { levelInfo } from "@/lib/levels";

export function generateStaticParams() {
  return missions.map((m) => ({ id: m.id }));
}

export default async function MissionPage({ params }: PageProps<"/mission/[id]">) {
  const { id } = await params;
  const mission = getMission(id);
  if (!mission) notFound();
  const type = categories.find((c) => c.games.some((g) => g.href === `/mission/${id}`));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Link
          href={type ? `/games/${type.slug}` : "/"}
          aria-label={`Back to ${type?.title ?? "Home"}`}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-violet-100 bg-white text-xl font-bold text-violet-700 shadow-sm hover:bg-violet-100"
        >
          ←
        </Link>
        <div className="min-w-0">
          <h1 className="text-2xl font-black leading-tight">
            {mission.title}
            <span className="ml-3 inline-block rounded-full bg-violet-100 px-3 py-1 align-middle text-xs font-bold text-violet-800">
              {levelInfo(mission.level).icon} Level {mission.level}: {levelInfo(mission.level).name}
            </span>
          </h1>
          <p className="text-sm text-indigo-800">{mission.brief}</p>
        </div>
      </div>
      <LevelGate key={mission.id} level={mission.level}>
        <Play
          key={mission.id}
          missionId={mission.id}
          scene={mission.scene}
          nextId={mission.next}
          characterName={mission.character.name}
          characterRole={mission.character.role}
          opening={mission.opening}
          goals={mission.goals.map(({ id, label, example }) => ({ id, label, example }))}
          hint={mission.hintHindi}
          examples={mission.level < 3}
        />
      </LevelGate>
    </div>
  );
}
