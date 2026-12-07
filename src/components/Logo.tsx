import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`logo-mark group inline-block ${className}`} aria-label="Dublin to Sydney home">
      <span className="logo-glitch block text-[10px] leading-none tracking-[0.35em] text-black/70 mb-1 uppercase">
        road trip · ireland → australia
      </span>
      <span className="font-[family-name:var(--font-display)] text-[clamp(1.35rem,4.2vw,2.35rem)] leading-none tracking-[0.12em] text-black uppercase">
        D
        <span className="relative inline-block">
          U
          <span
            aria-hidden
            className="absolute left-[12%] right-[12%] bottom-[0.08em] h-[0.14em] bg-[var(--d2s-red)]"
          />
        </span>
        BLIN{" "}
        <span className="tracking-[0.08em]">to</span> SYDNEY
      </span>
    </Link>
  );
}
