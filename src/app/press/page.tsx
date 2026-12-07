import { PageShell } from "@/components/PageShell";
import { pressContent } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Press" };

export default function PressPage() {
  return (
    <PageShell title="Press" lead="Coverage of the Dublin to Sydney road trip.">
      <div className="space-y-14">
        {pressContent.items.map((item) => (
          <article key={item.title} className="border-t border-black/10 pt-8">
            <h2 className="font-[family-name:var(--font-display)] text-sm tracking-[0.16em] uppercase text-black">
              {item.title}
            </h2>
            <p className="mt-3 max-w-3xl text-black/80">{item.body}</p>
            {"images" in item && item.images ? (
              <div className="mt-5 space-y-4">
                {item.images.map((img) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={img}
                    src={`/media/press/${img}`}
                    alt={item.title}
                    className="max-w-full h-auto border border-black/10 bg-[var(--d2s-panel)]"
                  />
                ))}
              </div>
            ) : null}
            {"audio" in item && item.audio ? (
              <ul className="mt-4 space-y-3">
                {item.audio.map((file) => (
                  <li key={file}>
                    <audio controls preload="none" className="w-full max-w-xl">
                      <source src={`/media/press/${file}`} type="audio/mpeg" />
                    </audio>
                    <a
                      className="mt-1 inline-block text-sm text-[var(--d2s-red)] underline"
                      href={`/media/press/${file}`}
                    >
                      Download {file}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </PageShell>
  );
}
