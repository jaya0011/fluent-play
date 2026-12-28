import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "@/components/Play";
import { getMission, missions } from "@/content/missions";
import { categories } from "@/lib/catalog";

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
      <div>
        <Link href={type ? `/games/${type.slug}` : "/"} className="text-sm text-stone-600 hover:underline">
          ← {type?.title ?? "Home"}
        </Link>
        <h1 className="text-2xl font-bold">{mission.title}</h1>
        <p className="text-stone-600">{mission.brief}</p>
      </div>
      <Play
        key={mission.id}
        missionId={mission.id}
        scene={mission.scene}
        nextId={mission.next}
        characterName={mission.character.name}
        opening={mission.opening}
        goals={mission.goals.map(({ id, label, example }) => ({ id, label, example }))}
        hint={mission.hintHindi}
      />
    </div>
  );
}
