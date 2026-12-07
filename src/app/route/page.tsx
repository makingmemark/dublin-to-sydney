import { PageShell } from "@/components/PageShell";
import { routeEntries } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Route" };

function routeImageSrc(routeSource: string, img: string) {
  const cleaned = img.replace(/^\.\//, "").replace(/\\/g, "/");
  const baseDir = routeSource.replace(/[^/]+$/, "");
  return `/media/route/${baseDir}${cleaned}`;
}

/** Trip order: Dublin → Sydney first, then Sydney → Dublin. */
function routeRank(id: string) {
  if (id.includes("sydney-to-dublin")) return 1;
  if (id.includes("dublin-to-sydney")) return 0;
  return 99;
}

export default function RoutePage() {
  const routes = [...routeEntries].sort((a, b) => routeRank(a.id) - routeRank(b.id));

  return (
    <PageShell
      title="Route"
      lead="The planned and travelled routes for Dublin → Sydney and the later Sydney → Dublin journey."
    >
      <div className="space-y-12">
        {routes.map((route) => (
          <article key={route.id} className="border-t border-black/10 pt-8">
            <h2 className="font-[family-name:var(--font-body)] text-sm tracking-[0.16em] uppercase">
              {route.title}
            </h2>
            {route.images?.length ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {route.images.slice(0, 8).map((img) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={img}
                    src={routeImageSrc(route.source, img)}
                    alt=""
                    className="max-h-64 w-auto border border-black/10 bg-[var(--d2s-panel)]"
                  />
                ))}
              </div>
            ) : null}
            <div className="prose-d2s mt-6 max-w-3xl space-y-3">
              {route.paragraphs
                .filter((p) => !p.startsWith("[[IMG:"))
                .slice(0, 50)
                .map((p, i) => (
                  <p key={`${route.id}-${i}`}>{p}</p>
                ))}
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
