import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { diaryEntries, journeyLabel, slugifyJourney } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Diary" };

export default function DiaryIndexPage() {
  const byJourney = new Map<string, typeof diaryEntries>();
  for (const e of diaryEntries) {
    const list = byJourney.get(e.journey) || [];
    list.push(e);
    byJourney.set(e.journey, list);
  }

  const order = ["PlanningTheTrips", "DublinToSydney", "Australia", "SydneyToDublin"];

  const journeys = [
    ...order.filter((j) => byJourney.has(j)),
    ...[...byJourney.keys()].filter((j) => !order.includes(j)),
  ];

  return (
    <PageShell
      title="Diary"
      lead="Country-by-country notes from both overland trips, plus planning notes and time in Australia between journeys."
    >
      <div className="space-y-10">
        {journeys.map((journey) => {
          const entries = byJourney.get(journey) || [];
          return (
            <section key={journey}>
              <h2 className="font-[family-name:var(--font-display)] text-sm tracking-[0.16em] uppercase border-b border-black/10 pb-2 mb-4">
                {journeyLabel(journey)}
              </h2>
              <ul className="columns-1 sm:columns-2 gap-x-10 space-y-2">
                {entries.map((e) => (
                  <li key={e.id} className="break-inside-avoid">
                    <Link
                      href={`/diary/${slugifyJourney(e.journey)}/${e.slug}`}
                      className="text-[var(--d2s-red)] underline underline-offset-2 hover:text-black"
                    >
                      {e.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
