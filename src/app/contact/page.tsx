import { PageShell } from "@/components/PageShell";
import { siteMeta } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageShell
      title="Contact"
      lead="Please feel free to contact any of us with questions and comments regarding our trip:"
    >
      <ul className="space-y-8 text-center max-w-lg mx-auto">
        {siteMeta.contacts.map((c) => (
          <li key={c.email}>
            <p className="font-[family-name:var(--font-display)] text-sm tracking-[0.16em] uppercase">
              {c.name}
            </p>
            <p className="mt-1 text-sm text-black/60">({c.place})</p>
            <p className="mt-2">
              Email:{" "}
              <a className="text-[var(--d2s-red)] underline underline-offset-2" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
