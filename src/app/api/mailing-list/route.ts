import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { email?: string; action?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const action = body.action || "subscribe";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Email required" }, { status: 400 });
  }

  if (action !== "subscribe") {
    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  }

  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "subscribers.log"),
      `${new Date().toISOString()}|${email}\n`,
      "utf8",
    );
  } catch {
    // Still acknowledge — local write may fail on some hosts; follow-up can wire a real list provider.
  }

  return NextResponse.json({ ok: true });
}
