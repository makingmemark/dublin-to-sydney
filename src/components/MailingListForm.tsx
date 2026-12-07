"use client";

import { FormEvent, useState } from "react";

export function MailingListForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/mailing-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), action: "subscribe" }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error || "Could not subscribe");
        return;
      }
      setStatus("ok");
      setMessage("Subscribed — thanks for joining the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error — try again later.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mailing-list w-full max-w-[220px]">
      <label className="block font-[family-name:var(--font-display)] text-[10px] tracking-[0.28em] text-black mb-1.5">
        MAILING LIST
      </label>
      <input
        type="email"
        name="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email address"
        className="w-full bg-[var(--d2s-red)] text-white placeholder:text-white/90 placeholder:italic placeholder:font-[family-name:var(--font-ticket)] px-2 py-1.5 text-sm border-0 outline-none focus:ring-2 focus:ring-black/40"
        aria-label="Email for mailing list"
      />
      <div className="mt-1 flex items-center justify-end gap-2">
        {message ? (
          <span
            className={`text-[10px] leading-tight ${status === "error" ? "text-[var(--d2s-red)]" : "text-black/70"}`}
          >
            {message}
          </span>
        ) : null}
        <button
          type="submit"
          disabled={status === "loading"}
          className="font-[family-name:var(--font-display)] text-[11px] tracking-[0.22em] text-black hover:text-[var(--d2s-active)] disabled:opacity-50"
        >
          {status === "loading" ? "…" : "SUBMIT"}
        </button>
      </div>
    </form>
  );
}
