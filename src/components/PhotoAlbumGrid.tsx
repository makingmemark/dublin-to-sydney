"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

export type AlbumImage = {
  src: string;
  alt: string;
};

export function PhotoAlbumGrid({ images }: { images: AlbumImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const open = openIndex !== null;
  const current = openIndex !== null ? images[openIndex] : null;

  const close = useCallback(() => setOpenIndex(null), []);

  const showPrev = useCallback(() => {
    setOpenIndex((i) => {
      if (i === null || images.length === 0) return i;
      return (i - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setOpenIndex((i) => {
      if (i === null || images.length === 0) return i;
      return (i + 1) % images.length;
    });
  }, [images.length]);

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

  function onThumbKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenIndex(index);
    }
  }

  return (
    <>
      <div className="album-grid">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--d2s-red)]"
            onClick={() => setOpenIndex(index)}
            onKeyDown={(e) => onThumbKeyDown(e, index)}
            aria-label={`Open photo ${index + 1} of ${images.length}: ${image.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {open && current ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/80 border-0 cursor-zoom-out"
            aria-label="Close photo viewer"
            onClick={close}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 flex max-h-full w-full max-w-5xl flex-col items-center gap-3"
          >
            <p id={titleId} className="sr-only">
              Photo {openIndex! + 1} of {images.length}: {current.alt}
            </p>

            <div className="relative flex w-full items-center justify-center">
              {images.length > 1 ? (
                <button
                  type="button"
                  onClick={showPrev}
                  className="absolute left-0 z-20 hidden sm:inline-flex h-11 w-11 items-center justify-center bg-white/95 text-black text-xl border border-black/10 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              ) : null}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[min(80vh,900px)] max-w-full object-contain bg-black/20 shadow-lg"
              />

              {images.length > 1 ? (
                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-0 z-20 hidden sm:inline-flex h-11 w-11 items-center justify-center bg-white/95 text-black text-xl border border-black/10 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label="Next photo"
                >
                  ›
                </button>
              ) : null}
            </div>

            <div className="flex w-full max-w-full items-center justify-between gap-3 text-white">
              <p className="min-w-0 truncate text-sm">
                {openIndex! + 1} / {images.length}
                <span className="opacity-70"> · {current.alt}</span>
              </p>
              <div className="flex shrink-0 items-center gap-2">
                {images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      className="sm:hidden inline-flex h-9 px-3 items-center justify-center bg-white/95 text-black text-sm border border-black/10"
                      aria-label="Previous photo"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      className="sm:hidden inline-flex h-9 px-3 items-center justify-center bg-white/95 text-black text-sm border border-black/10"
                      aria-label="Next photo"
                    >
                      Next
                    </button>
                  </>
                ) : null}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={close}
                  className="inline-flex h-9 px-3 items-center justify-center bg-white text-black text-sm font-semibold tracking-wide uppercase border border-black/10 hover:bg-[var(--d2s-red)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
