import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "@/components/Play";
import { getMission, missions } from "@/content/missions";

export function generateStaticParams() {
  return missions.map((m) => ({ id: m.id }));
}

export default async function MissionPage({ params }: PageProps<"/mission/[id]">) {
  const { id } = await params;
  const mission = getMission(id);
  if (!mission) notFound();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4">
      <Link href="/" className="text-sm underline">
        Town map
      </Link>
      <h1 className="text-2xl font-bold">{mission.title}</h1>
      <p className="opacity-70">{mission.brief}</p>
      <Play
        key={mission.id}
        missionId={mission.id}
        scene={mission.scene}
        nextId={mission.next}
        characterName={mission.character.name}
        opening={mission.opening}
        goals={mission.goals.map(({ id, label }) => ({ id, label }))}
        hint={mission.hintHindi}
      />
    </main>
  );
}
