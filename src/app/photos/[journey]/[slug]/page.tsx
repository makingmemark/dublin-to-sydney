import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PhotoAlbumGrid } from "@/components/PhotoAlbumGrid";
import {
  getPhotoAlbum,
  journeyLabel,
  photoAlbumEntries,
  photoSrc,
  slugifyJourney,
} from "@/lib/content";

export function generateStaticParams() {
  return photoAlbumEntries.map((a) => ({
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
  const album = getPhotoAlbum(journey, slug);
  return { title: album ? album.title : "Photos" };
}

export default async function PhotoAlbumPage({
  params,
}: {
  params: Promise<{ journey: string; slug: string }>;
}) {
  const { journey, slug } = await params;
  const album = getPhotoAlbum(journey, slug);
  if (!album) notFound();

  const images = album.images.map((file) => ({
    src: photoSrc(album, file),
    alt: file.replace(/\.[^.]+$/, "").replace(/_/g, " "),
  }));

  return (
    <PageShell title={album.title} lead={`${journeyLabel(album.journey)} · ${album.count} photos`}>
      <p className="mb-6 text-sm">
        <Link href="/photos" className="text-[var(--d2s-red)] underline underline-offset-2">
          ← All photo albums
        </Link>
      </p>
      <PhotoAlbumGrid images={images} />
    </PageShell>
  );
}
