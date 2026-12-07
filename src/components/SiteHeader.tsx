"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { MailingListForm } from "./MailingListForm";
import { NAV_ITEMS } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="site-header relative border-b border-black/10 bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 3px)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-3 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <Logo />
          <div className="lg:pt-1 lg:shrink-0">
            <MailingListForm />
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-black/5 pt-3"
        >
          {NAV_ITEMS.map((item, i) => {
            const active = isActive(pathname, item.href);
            return (
              <span key={item.href} className="inline-flex items-center">
                {i > 0 ? (
                  <span className="mx-1.5 text-black/30 font-[family-name:var(--font-display)] text-[10px]" aria-hidden>
                    /
                  </span>
                ) : null}
                <Link
                  href={item.href}
                  className={`font-[family-name:var(--font-display)] text-[11px] sm:text-[12px] tracking-[0.18em] transition-colors ${
                    active
                      ? "text-[var(--d2s-active)]"
                      : "text-black hover:text-[var(--d2s-red)]"
                  }`}
                >
                  {item.label}
                </Link>
              </span>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
