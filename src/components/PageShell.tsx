import { ReactNode } from "react";

export function PageShell({
  title,
  children,
  lead,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-8 max-w-3xl">
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl tracking-[0.14em] uppercase text-black">
            {title}
          </h1>
          {lead ? (
            <p className="mt-3 text-[15px] leading-relaxed text-black/75 font-[family-name:var(--font-body)]">
              {lead}
            </p>
          ) : null}
        </header>
        <div className="font-[family-name:var(--font-body)] text-[15px] leading-relaxed text-black/90">
          {children}
        </div>
      </div>
    </main>
  );
}
