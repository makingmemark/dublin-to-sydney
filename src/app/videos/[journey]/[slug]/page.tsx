import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { VideoAlbumList } from "@/components/VideoAlbumList";
import {
  getVideoAlbum,
  journeyLabel,
  slugifyJourney,
  videoAlbumEntries,
  videoPlaySrc,
  videoSrc,
  videoTitle,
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

  // Do NOT existsSync() under public/ here — that makes Next file-tracing pull
  // the whole media tree (~500MB+) into the Netlify server function zip.
  // All trip clips have sibling .mp4s for in-browser play; FLV remains download.
  const videos = album.videos.map((file) => {
    const playPath = videoPlaySrc(album, file);
    return {
      title: videoTitle(file),
      playSrc: playPath,
      downloadSrc: videoSrc(album, file),
    };
  });

  const playable = videos.filter((v) => v.playSrc).length;

  return (
    <PageShell
      title={album.title}
      lead={`${journeyLabel(album.journey)} · ${album.count} clips (${playable} playable in-browser)`}
    >
      <p className="mb-6 text-sm">
        <Link href="/videos" className="text-[var(--d2s-red)] underline underline-offset-2">
          ← All video albums
        </Link>
      </p>
      <VideoAlbumList videos={videos} />
    </PageShell>
  );
}
