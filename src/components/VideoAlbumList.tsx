"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

export type AlbumVideo = {
  title: string;
  playSrc: string | null;
  downloadSrc: string;
};

export function VideoAlbumList({ videos }: { videos: AlbumVideo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const open = openIndex !== null;
  const current = openIndex !== null ? videos[openIndex] : null;

  const close = useCallback(() => {
    videoRef.current?.pause();
    setOpenIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setOpenIndex((i) => {
      if (i === null || videos.length === 0) return i;
      return (i - 1 + videos.length) % videos.length;
    });
  }, [videos.length]);

  const showNext = useCallback(() => {
    setOpenIndex((i) => {
      if (i === null || videos.length === 0) return i;
      return (i + 1) % videos.length;
    });
  }, [videos.length]);

  useEffect(() => {
    if (!open) return;

    lastFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 0);

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocusRef.current?.focus?.();
    };
  }, [open, close, showPrev, showNext]);

  useEffect(() => {
    if (!open || !current?.playSrc) return;
    const el = videoRef.current;
    if (!el) return;
    el.load();
    void el.play().catch(() => {
      /* autoplay may be blocked; controls remain */
    });
  }, [open, openIndex, current?.playSrc]);

  return (
    <>
      <ul className="space-y-2 max-w-2xl">
        {videos.map((video, index) => (
          <li
            key={video.downloadSrc}
            className="flex items-center justify-between gap-4 border-b border-black/5 py-2"
          >
            <span className="text-sm break-all">{video.title}</span>
            <div className="flex shrink-0 items-center gap-3">
              {video.playSrc ? (
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--d2s-red)] hover:text-black"
                >
                  Play
                </button>
              ) : (
                <span className="text-[10px] tracking-wide uppercase text-black/40">
                  FLV only
                </span>
              )}
              <a
                href={video.downloadSrc}
                className="text-[11px] font-semibold tracking-[0.16em] uppercase text-black/55 hover:text-[var(--d2s-red)]"
                download
              >
                Download
              </a>
            </div>
          </li>
        ))}
      </ul>

      {open && current ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 border-0 bg-black/85 cursor-default"
            aria-label="Close video player"
            onClick={close}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 flex w-full max-w-4xl flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3 text-white">
              <p id={titleId} className="min-w-0 truncate text-sm font-semibold">
                {current.title}
                <span className="font-normal opacity-70">
                  {" "}
                  · {openIndex! + 1}/{videos.length}
                </span>
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                className="inline-flex h-9 px-3 items-center justify-center bg-white text-black text-sm font-semibold tracking-wide uppercase border border-black/10 hover:bg-[var(--d2s-red)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Close
              </button>
            </div>

            {current.playSrc ? (
              <video
                ref={videoRef}
                key={current.playSrc}
                controls
                playsInline
                className="w-full max-h-[min(75vh,820px)] bg-black"
                src={current.playSrc}
              >
                <a href={current.downloadSrc}>Download video</a>
              </video>
            ) : (
              <div className="bg-black/60 text-white p-6 text-sm">
                This clip is still Flash Video (.flv) and can’t play in-browser.
                Use Download for the original file.
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                {videos.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      className="inline-flex h-9 px-3 items-center bg-white/95 text-black text-sm border border-black/10"
                      aria-label="Previous video"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      className="inline-flex h-9 px-3 items-center bg-white/95 text-black text-sm border border-black/10"
                      aria-label="Next video"
                    >
                      Next
                    </button>
                  </>
                ) : null}
              </div>
              <a
                href={current.downloadSrc}
                download
                className="text-sm text-white/80 underline underline-offset-2 hover:text-white"
              >
                Download original
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
