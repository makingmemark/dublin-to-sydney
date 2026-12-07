import Link from "next/link";
import { siteMeta } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden border-b border-black/10 bg-white/40">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(135deg, transparent 40%, #9b0000 40%, #9b0000 41%, transparent 41%), linear-gradient(-135deg, transparent 60%, #111 60%, #111 61%, transparent 61%)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 text-center">
          <p className="font-[family-name:var(--font-logo)] text-[11px] tracking-[0.35em] text-[var(--d2s-red)] uppercase mb-5">
            Dublin → Sydney
          </p>
          <h1 className="font-[family-name:var(--font-logo)] text-[clamp(0.9rem,2.75vw,1.5rem)] tracking-[0.06em] uppercase text-black leading-[1.15]">
            Dublin to Sydney
          </h1>
          <p className="mt-6 text-[17px] leading-relaxed text-black/80 font-[family-name:var(--font-body)]">
            {siteMeta.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/diary"
              className="inline-flex items-center border border-black px-5 py-2.5 font-[family-name:var(--font-logo)] text-[11px] tracking-[0.22em] text-black hover:border-[var(--d2s-red)] hover:text-[var(--d2s-red)] transition-colors"
            >
              READ THE DIARY
            </Link>
            <Link
              href="/photos"
              className="inline-flex items-center border border-black px-5 py-2.5 font-[family-name:var(--font-logo)] text-[11px] tracking-[0.22em] text-black hover:border-[var(--d2s-red)] hover:text-[var(--d2s-red)] transition-colors"
            >
              VIEW PHOTOS
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-4 text-[15px] leading-relaxed text-black/85 font-[family-name:var(--font-body)] text-center">
          {siteMeta.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-2 text-sm text-black/70 italic">{siteMeta.memorial}</p>
          {siteMeta.lastUpdate ? (
            <p className="pt-4 text-xs tracking-wide text-black/50 uppercase">
              Last update: {siteMeta.lastUpdate}
            </p>
          ) : null}
        </div>
      </section>
    </main>
  );
}
