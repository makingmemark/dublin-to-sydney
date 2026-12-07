import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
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

  const videos = album.videos.map((file) => {
    const playPath = videoPlaySrc(album, file);
    const absMp4 = path.join(process.cwd(), "public", playPath.replace(/^\//, ""));
    const hasMp4 = existsSync(absMp4);
    return {
      title: videoTitle(file),
      playSrc: hasMp4 ? playPath : null,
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
