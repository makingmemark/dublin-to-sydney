import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { journeyLabel, slugifyJourney, videoAlbumEntries } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Videos" };

export default function VideosIndexPage() {
  const byJourney = new Map<string, typeof videoAlbumEntries>();
  for (const a of videoAlbumEntries) {
    const list = byJourney.get(a.journey) || [];
    list.push(a);
    byJourney.set(a.journey, list);
  }

  const order = ["DublinToSydney", "SydneyToDublin", "Australia"];
  const journeys = [
    ...order.filter((j) => byJourney.has(j)),
    ...[...byJourney.keys()].filter((j) => !order.includes(j)),
  ];

  return (
    <PageShell
      title="Videos"
      lead="Original trip videos are Flash Video (.flv). Modern browsers cannot play FLV natively — downloads are listed until a conversion pass is done."
    >
      <div className="space-y-10">
        {journeys.map((journey) => {
          const albums = byJourney.get(journey) || [];
          return (
            <section key={journey}>
              <h2 className="font-[family-name:var(--font-display)] text-sm tracking-[0.16em] uppercase border-b border-black/10 pb-2 mb-4">
                {journeyLabel(journey)}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {albums.map((a) => (
                  <li key={`${a.journey}-${a.slug}`}>
                    <Link
                      href={`/videos/${slugifyJourney(a.journey)}/${a.slug}`}
                      className="block border border-black/10 bg-white/70 px-4 py-3 hover:border-[var(--d2s-red)] transition-colors"
                    >
                      <span className="font-[family-name:var(--font-display)] text-[11px] tracking-[0.14em] uppercase">
                        {a.title}
                      </span>
                      <span className="mt-1 block text-xs text-black/50">{a.count} videos</span>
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
