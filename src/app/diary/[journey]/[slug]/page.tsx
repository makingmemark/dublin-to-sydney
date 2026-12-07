import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import {
  diaryEntries,
  diaryImageSrc,
  getDiaryEntry,
  journeyLabel,
  slugifyJourney,
} from "@/lib/content";

export function generateStaticParams() {
  return diaryEntries.map((e) => ({
    journey: slugifyJourney(e.journey),
    slug: e.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ journey: string; slug: string }>;
}) {
  const { journey, slug } = await params;
  const entry = getDiaryEntry(journey, slug);
  return { title: entry ? entry.title : "Diary" };
}

export default async function DiaryEntryPage({
  params,
}: {
  params: Promise<{ journey: string; slug: string }>;
}) {
  const { journey, slug } = await params;
  const entry = getDiaryEntry(journey, slug);
  if (!entry) notFound();

  return (
    <PageShell title={entry.title} lead={journeyLabel(entry.journey)}>
      <p className="mb-6 text-sm">
        <Link href="/diary" className="text-[var(--d2s-red)] underline underline-offset-2">
          ← All diary entries
        </Link>
      </p>
      <article className="prose-d2s max-w-3xl">
        {entry.paragraphs.map((p, i) => {
          if (p.startsWith("[[IMG:") && p.endsWith("]]")) {
            const src = p.slice(6, -2);
            const href = diaryImageSrc(entry, src);
            if (!href) return null;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${entry.id}-img-${i}`}
                src={href}
                alt=""
                className="my-6 max-w-full border border-black/10 bg-[var(--d2s-panel)]"
              />
            );
          }
          // Skip duplicate title as first paragraph when it matches h1
          if (i === 0 && p === entry.title) return null;
          return <p key={`${entry.id}-p-${i}`}>{p}</p>;
        })}
      </article>
    </PageShell>
  );
}
