import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`logo-mark group inline-block ${className}`} aria-label="Dublin to Sydney home">
      <span className="font-[family-name:var(--font-logo)] text-[clamp(0.75rem,2.25vw,1.3rem)] leading-none tracking-[0.06em] text-black uppercase">
        D
        <span className="relative inline-block">
          U
          <span
            aria-hidden
            className="absolute left-[12%] right-[12%] bottom-[0.08em] h-[0.14em] bg-[var(--d2s-red)]"
          />
        </span>
        BLIN{" "}
        <span className="tracking-[0.04em]">to</span> SYDNEY
      </span>
    </Link>
  );
}
