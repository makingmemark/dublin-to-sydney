import { PageShell } from "@/components/PageShell";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <PageShell
      title="Messages"
      lead="The original site used a Flash message board (Board/). Interactive posting is not wired in this rebuild yet."
    >
      <div className="max-w-2xl space-y-4 bg-white/60 border border-black/10 p-6">
        <p>
          In the early-2000s site, visitors could register and leave messages for Mark, Simon and
          Annesley via a Flash/PHP board.
        </p>
        <p>
          For now, please use the{" "}
          <a href="/contact" className="text-[var(--d2s-red)] underline underline-offset-2">
            Contact
          </a>{" "}
          page, or join the mailing list from the header. A modern guestbook can be added in a
          follow-up.
        </p>
      </div>
    </PageShell>
  );
}
