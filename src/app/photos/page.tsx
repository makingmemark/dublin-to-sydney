import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { journeyLabel, photoAlbumEntries, slugifyJourney } from "@/lib/content";
import { sortJourneys, sortWithinJourney } from "@/lib/trip-order";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Photos" };

export default function PhotosIndexPage() {
  const byJourney = new Map<string, typeof photoAlbumEntries>();
  for (const a of photoAlbumEntries) {
    const list = byJourney.get(a.journey) || [];
    list.push(a);
    byJourney.set(a.journey, list);
  }

  const journeys = sortJourneys([...byJourney.keys()]);

  return (
    <PageShell
      title="Photos"
      lead="Albums from Dublin → Sydney, Sydney → Dublin, and time in Australia between the trips."
    >
      <div className="space-y-10">
        {journeys.map((journey) => {
          const albums = sortWithinJourney(
            journey,
            byJourney.get(journey) || [],
            (a) => a.folder,
          );
          return (
            <section key={journey}>
              <h2 className="text-sm font-semibold tracking-[0.16em] uppercase border-b border-black/10 pb-2 mb-4">
                {journeyLabel(journey)}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {albums.map((a) => (
                  <li key={`${a.journey}-${a.slug}`}>
                    <Link
                      href={`/photos/${slugifyJourney(a.journey)}/${a.slug}`}
                      className="block border border-black/10 bg-white/70 px-4 py-3 hover:border-[var(--d2s-red)] transition-colors"
                    >
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
                        {a.title}
                      </span>
                      <span className="mt-1 block text-xs text-black/50">{a.count} photos</span>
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
