import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import {
  getVideoAlbum,
  journeyLabel,
  slugifyJourney,
  videoAlbumEntries,
  videoSrc,
} from "@/lib/content";

export function generateStaticParams() {
  return videoAlbumEntries.map((a) => ({
    journey: slugifyJourney(a.journey),
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ journey: string; slug: string }>;
}) {
  const { journey, slug } = await params;
  const album = getVideoAlbum(journey, slug);
  return { title: album ? album.title : "Videos" };
}

export default async function VideoAlbumPage({
  params,
}: {
  params: Promise<{ journey: string; slug: string }>;
}) {
  const { journey, slug } = await params;
  const album = getVideoAlbum(journey, slug);
  if (!album) notFound();

  return (
    <PageShell
      title={album.title}
      lead={`${journeyLabel(album.journey)} · ${album.count} FLV files (download / convert to play in-browser)`}
    >
      <p className="mb-6 text-sm">
        <Link href="/videos" className="text-[var(--d2s-red)] underline underline-offset-2">
          ← All video albums
        </Link>
      </p>
      <ul className="space-y-2 max-w-2xl">
        {album.videos.map((file) => (
          <li key={file} className="flex items-center justify-between gap-4 border-b border-black/5 py-2">
            <span className="text-sm break-all">{file.replace(/\.flv$/i, "").replace(/_/g, " ")}</span>
            <a
              href={videoSrc(album, file)}
              className="shrink-0 font-[family-name:var(--font-display)] text-[10px] tracking-[0.16em] text-[var(--d2s-red)]"
              download
            >
              DOWNLOAD
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
