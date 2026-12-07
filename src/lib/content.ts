import diary from "../../content/diary.json";
import routes from "../../content/routes.json";
import photoAlbums from "../../content/photo-albums.json";
import videoAlbums from "../../content/video-albums.json";
import press from "../../content/press.json";
import site from "../../content/site.json";

export type DiaryEntry = (typeof diary)[number];
export type RouteEntry = (typeof routes)[number];
export type PhotoAlbum = (typeof photoAlbums)[number];
export type VideoAlbum = (typeof videoAlbums)[number];

export const siteMeta = site;
export const diaryEntries = diary as DiaryEntry[];
export const routeEntries = routes as RouteEntry[];
export const photoAlbumEntries = photoAlbums as PhotoAlbum[];
export const videoAlbumEntries = videoAlbums as VideoAlbum[];
export const pressContent = press;

export function journeyLabel(journey: string) {
  return journey
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/To/g, " to ")
    .replace(/_/g, " ");
}

export function getDiaryEntry(journey: string, slug: string) {
  return diaryEntries.find((e) => slugifyJourney(e.journey) === journey && e.slug === slug);
}

export function slugifyJourney(journey: string) {
  return journey
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .replace(/\s+/g, "-")
    .toLowerCase();
}

export function getDiaryByJourneySlug(journeySlug: string) {
  return diaryEntries.filter((e) => slugifyJourney(e.journey) === journeySlug);
}

export function getPhotoAlbum(journey: string, slug: string) {
  return photoAlbumEntries.find(
    (a) => slugifyJourney(a.journey) === journey && a.slug === slug,
  );
}

export const photoJourneys = () => {
  const map = new Map<string, PhotoAlbum[]>();
  for (const a of photoAlbumEntries) {
    const list = map.get(a.journey) || [];
    list.push(a);
    map.set(a.journey, list);
  }
  return map;
};

export function getVideoAlbum(journey: string, slug: string) {
  return videoAlbumEntries.find(
    (a) => slugifyJourney(a.journey) === journey && a.slug === slug,
  );
}

export function diaryImageSrc(entry: DiaryEntry, src: string) {
  if (!src) return null;
  if (src.startsWith("http")) return src;
  const cleaned = src.replace(/^\.\//, "").replace(/\\/g, "/");
  if (cleaned.includes("_files/")) {
    const journey = entry.source.split("/")[0];
    return `/media/diary/${journey}/${cleaned}`;
  }
  const dir = entry.source.replace(/[^/]+$/, "");
  return `/media/diary/${dir}${cleaned}`;
}

export function photoSrc(album: PhotoAlbum, file: string) {
  return `/media/pictures/${album.journey}/${album.folder}/${file}`;
}

export function videoSrc(album: VideoAlbum, file: string) {
  return `/media/videos/${album.journey}/${album.folder}/${file}`;
}

export function videoPlaySrc(album: VideoAlbum, flvFile: string) {
  const base = flvFile.replace(/\.flv$/i, "");
  return `/media/videos/${album.journey}/${album.folder}/${base}.mp4`;
}

export function videoTitle(file: string) {
  return file.replace(/\.flv$/i, "").replace(/_/g, " ");
}
